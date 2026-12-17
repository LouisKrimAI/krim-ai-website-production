'use client'

/**
 * HarnessVideo — reusable canvas luma-key player.
 *
 * Plays the harness orb video off-screen; each frame is drawn to a canvas
 * with per-pixel alpha = max(R,G,B) × 1.6. Black → transparent. Glowing
 * sphere → fully opaque. No rectangular container visible.
 *
 * Usage: drop anywhere — the video preloads and plays on mount
 * and loops with a 1.5 s breath between plays.
 */

import { useRef, useEffect } from 'react'
import { createHarnessGL } from './harness-shader'

interface HarnessVideoProps {
  className?: string
  maxWidth?: string
  /** 'square' crops the 800×450 source to its centre 450×450. The orb is a
   *  square subject in a landscape frame, so about half the frame is dead
   *  black: cropping renders the orb far larger at the same CSS width, and
   *  drops the per-frame luma pass from 360k to 202.5k pixels. */
  crop?: 'wide' | 'square'
  /** The ground glow behind the orb. 'mint' is the default (the live homepage
   *  §5). 'gold' is used where the film sits in a section about the boundary,
   *  so it reads as its own moment rather than a second hero orb. */
  glowTone?: 'mint' | 'gold'
}

const GLOW = {
  mint: 'radial-gradient(50% 50% at 50% 50%, rgb(var(--c-mint) / 0.08) 0%, rgb(var(--c-cyan) / 0.04) 40%, transparent 70%)',
  gold: 'radial-gradient(50% 50% at 50% 50%, rgb(var(--c-gold) / 0.07) 0%, rgb(var(--c-cyan) / 0.03) 45%, transparent 72%)',
} as const

export default function HarnessVideo({ className = '', maxWidth = '520px', glowTone = 'mint', crop = 'wide' }: HarnessVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    const square = crop === 'square'
    const W = square ? 450 : 800
    const H = 450
    // source rect: the centre 450px of the 800px frame when cropping
    const SX = square ? 175 : 0
    const SW = square ? 450 : 800
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    /* ---------- the light path ----------
       On paper the luma key is the wrong tool: it makes the black ground
       transparent, but the subject is pure emission, so the orb thins to a
       pastel smudge. The owner's "Harness Orb on White" reference re-grades the
       same footage with a shader instead — see components/harness-shader.ts.

       A canvas can only ever hold one context type, so the two paths need two
       canvases. Both are rendered; CSS shows one per theme, which also keeps
       this clear of the hydration rule — nothing here branches on the theme
       during render. The loop paints only whichever one is on screen. */
    const glCanvas = glRef.current
    if (glCanvas) { glCanvas.width = W; glCanvas.height = H }
    const paintGL = glCanvas ? createHarnessGL(glCanvas, square) : null

    const isLight = () => document.documentElement.getAttribute('data-theme') === 'light'
    let bgKey = ''
    let bgRgb: [number, number, number] = [242, 245, 249]
    const readBg = () => {
      // the shader composites onto its own background, so it needs the colour
      // of whatever it is sitting on
      const v = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
      if (v === bgKey) return
      bgKey = v
      const m = v.match(/[\d.]+/g)
      if (m && m.length >= 3) bgRgb = [Number(m[0]), Number(m[1]), Number(m[2])]
    }
    readBg()
    const themeObs = new MutationObserver(readBg)
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const t0 = performance.now()
    const paintLight = () => {
      if (!paintGL) return
      readBg()
      paintGL(video, bgRgb, bgKey, ((performance.now() - t0) / 1000) * 0.6)
    }

    let rafId = 0
    let running = false
    let lastTime = -1

    const drawFrame = () => {
      if (!running) return
      if (isLight()) {
        // the shader animates on its own clock (filaments, rims, pulse), so it
        // repaints every frame rather than only on a new video frame
        paintLight()
        rafId = requestAnimationFrame(drawFrame)
        return
      }
      if (video.currentTime !== lastTime) {
        lastTime = video.currentTime
        ctx.drawImage(video, SX, 0, SW, H, 0, 0, W, H)
        const frame = ctx.getImageData(0, 0, W, H)
        const d = frame.data
        for (let i = 0; i < d.length; i += 4) {
          const lum = Math.max(d[i], d[i + 1], d[i + 2])
          d[i + 3] = Math.min(255, lum * 1.6)
        }
        ctx.putImageData(frame, 0, 0)
      }
      rafId = requestAnimationFrame(drawFrame)
    }

    const start = () => { running = true; rafId = requestAnimationFrame(drawFrame) }
    const stop  = () => { running = false; cancelAnimationFrame(rafId) }

    // Reduced motion: paint ONE frame and stop. The orb is the graphic, so it
    // still appears; it simply doesn't move. Read inside the effect, so SSR
    // and hydration are unaffected.
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      const paintStill = () => {
        const draw = () => {
          paintLight()
          ctx.drawImage(video, SX, 0, SW, H, 0, 0, W, H)
          const frame = ctx.getImageData(0, 0, W, H)
          const d = frame.data
          for (let i = 0; i < d.length; i += 4) {
            d[i + 3] = Math.min(255, Math.max(d[i], d[i + 1], d[i + 2]) * 1.6)
          }
          ctx.putImageData(frame, 0, 0)
        }
        video.addEventListener('seeked', draw, { once: true })
        // a frame with the orb at full brightness, not the dark first frame
        video.currentTime = Math.min(1.2, video.duration || 1.2)
      }
      if (video.readyState >= 2) paintStill()
      else video.addEventListener('loadeddata', paintStill, { once: true })
      return () => stop()
    }

    video.addEventListener('play', start)
    video.addEventListener('pause', stop)
    video.addEventListener('ended', () => {
      stop()
      setTimeout(() => { if (onScreen) video.play().catch(() => {}) }, 1500)
    })

    // Start immediately — waiting for scroll-into-view made the orb pop in
    // late. The clip is small; muted autoplay is permitted everywhere.
    const kickoff = () => video.play().catch(() => {})
    if (video.readyState >= 2) kickoff()
    else video.addEventListener('loadeddata', kickoff, { once: true })

    // ...but once it has appeared, stop burning a per-pixel pass per frame
    // while the section is scrolled away.
    let onScreen = true
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting
        if (e.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: '200px' }
    )
    io.observe(canvas)

    return () => {
      stop()
      io.disconnect()
      themeObs.disconnect()
      video.removeEventListener('loadeddata', kickoff)
    }
  }, [crop])

  return (
    <div className={`relative mx-auto w-full ${className}`} style={{ maxWidth }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: GLOW[glowTone] }}
      />
      <video
        ref={videoRef}
        preload="auto"
        muted
        playsInline
        style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }}
      >
        <source src="/videos/harness/harness-orb.webm" type="video/webm" />
        <source src="/videos/harness/harness-orb.mp4" type="video/mp4" />
      </video>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="krim-harness-2d relative w-full"
        style={{
          maskImage: 'radial-gradient(ellipse 84% 88% at 50% 50%, black 60%, transparent 92%)',
          WebkitMaskImage: 'radial-gradient(ellipse 84% 88% at 50% 50%, black 60%, transparent 92%)',
        }}
      />
      {/* the light grade; CSS swaps which canvas is visible (see globals.css) */}
      <canvas
        ref={glRef}
        aria-hidden
        className="krim-harness-gl absolute inset-0 h-full w-full"
        style={{
          maskImage: 'radial-gradient(ellipse 84% 88% at 50% 50%, black 60%, transparent 92%)',
          WebkitMaskImage: 'radial-gradient(ellipse 84% 88% at 50% 50%, black 60%, transparent 92%)',
        }}
      />
    </div>
  )
}
