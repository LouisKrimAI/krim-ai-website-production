#!/usr/bin/env node
/**
 * Print a full-bleed HTML deck/brief to PDF at an arbitrary page size.
 * Unlike print_submission.js (A4 letterhead with margin header/footer), this
 * renders edge-to-edge with zero margins — for carousels and cover-style pages
 * that draw their own chrome.
 *
 * Run: node --experimental-websocket scripts/print_deck.js <input.html> <output.pdf> <widthIn> <heightIn> [--css-page-size]
 * e.g. carousel 1080×1080px → 11.25 11.25   ·   A4 portrait → 8.27 11.69
 *
 * --css-page-size makes Chrome take the paper from the document's own
 * `@page { size: ... }` rule instead of the width/height args. Use it when the
 * deck's .page boxes are sized in the same units as its @page rule: an inch-based
 * paper arg gets snapped to Chrome's own grid, and any mismatch with the page box
 * leaves a hairline of unpainted paper (or the body colour) down an edge.
 */

const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const PORT = 9334

const args = process.argv.slice(2)
const useCssPageSize = args.includes('--css-page-size')
const [inputArg, outputArg, wArg, hArg] = args.filter((a) => !a.startsWith('--'))
if (!inputArg || !outputArg || !wArg || !hArg) {
  console.error('usage: print_deck.js <input.html> <output.pdf> <widthIn> <heightIn> [--css-page-size]')
  process.exit(1)
}
const input = path.resolve(inputArg)
const output = path.resolve(outputArg)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

;(async () => {
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/krim-deck-profile',
    `file://${input}`,
  ], { stdio: 'ignore' })

  let target = null
  for (let i = 0; i < 40; i++) {
    await sleep(300)
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()
      target = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl)
      if (target) break
    } catch (_) {}
  }
  if (!target) { chrome.kill(); throw new Error('no devtools target') }

  const ws = new WebSocket(target.webSocketDebuggerUrl)
  let id = 0
  const pending = new Map()
  const send = (method, params = {}) => new Promise((res, rej) => {
    const m = ++id; pending.set(m, { res, rej })
    ws.send(JSON.stringify({ id: m, method, params }))
  })
  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data)
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id); pending.delete(msg.id)
      msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result)
    }
  })
  await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej) })

  await send('Page.enable')
  const loaded = new Promise((res) => {
    const on = (ev) => { const m = JSON.parse(ev.data)
      if (m.method === 'Page.loadEventFired') { ws.removeEventListener('message', on); res() } }
    ws.addEventListener('message', on)
  })
  await send('Page.navigate', { url: `file://${input}` })
  await loaded
  await sleep(1500) // webfonts + images

  // Every .page is `height: 297mm; overflow: hidden`, so content that grows past the
  // page box is silently deleted — the footer vanishes and the PDF still renders.
  // Measure the lowest piece of real text on each page and refuse to write a broken file.
  const probe = await send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const bad = []
      document.querySelectorAll('.page').forEach((pg, i) => {
        const box = pg.getBoundingClientRect()
        let lowest = -Infinity
        pg.querySelectorAll('*').forEach((el) => {
          if (el.children.length) return
          const txt = (el.textContent || '').trim()
          if (!txt && el.tagName !== 'IMG') return
          const r = el.getBoundingClientRect()
          if (r.height === 0) return
          if (r.bottom > lowest) lowest = r.bottom
        })
        const gap = Math.round((box.bottom - lowest) * 10) / 10
        if (gap < 0) bad.push({ page: i + 1, overflowPx: -gap })
      })
      return bad
    })()`,
  })
  const overflowing = (probe.result && probe.result.value) || []
  if (overflowing.length) {
    console.error(`REFUSED to write ${output} — content runs past the page box and would be clipped:`)
    overflowing.forEach((o) => console.error(`  page ${o.page}: ${o.overflowPx}px past the edge`))
    ws.close(); chrome.kill(); process.exit(1)
  }

  const { data } = await send('Page.printToPDF', {
    printBackground: true,
    paperWidth: parseFloat(wArg), paperHeight: parseFloat(hArg),
    marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0,
    displayHeaderFooter: false,
    preferCSSPageSize: useCssPageSize,
  })
  fs.mkdirSync(path.dirname(output), { recursive: true })
  fs.writeFileSync(output, Buffer.from(data, 'base64'))
  console.log(`wrote ${output} (${(fs.statSync(output).size / 1024).toFixed(0)} KB)`)
  ws.close(); chrome.kill(); process.exit(0)
})().catch((e) => { console.error(e); process.exit(1) })
