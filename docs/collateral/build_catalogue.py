# -*- coding: utf-8 -*-
"""
Renders the KrimOS Product Catalogue to a single HTML file of A4 pages.

    python3 -I docs/collateral/build_catalogue.py
    node --experimental-websocket scripts/print_deck.js \
         docs/collateral/krimos-catalogue.html \
         docs/collateral/KrimOS_Product_Catalogue.pdf 8.27 11.69 --css-page-size

Content lives in catalogue_data.py. Layout lives here. The house print system is
the one in docs/pitch/imc/krim-onepager.html: navy #1A1E47, mint #00FF87 on navy
only, deep green #00794A on light only, gold #C8973B for labels on light,
Playfair Display for display, Lora for taglines and captions, Inter for
everything else, a constant 26px gutter.

Each bundle gets two pages: a light page of modules and the desks that own them,
then a navy page of what it moves and how it runs on a single file.

LAYOUT RULE, learned the hard way: a page is composed, not sprung. Use .fill
only where a deliberate band of air belongs (a cover, a closing page). Anywhere
else a .fill opens a hole in the MIDDLE of the page, which reads as a rendering
fault rather than as restraint. If a page needs a .fill to reach the bottom it is
short of content, and content is the fix.
"""
import io, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from catalogue_data import (BASIS, CONTROL, BUNDLES, LADDER, PILOT, DEPLOYMENT,
                            AUTONOMY, LIFECYCLE, BRING, PRICING, KEEPS, NOTDO, DESKS,
                            GLOSS, DRIVERS, EXTRA, FRAMEWORKS, RAILS, TIMEAXIS)

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'krimos-catalogue.html')

# tone: (accent on light, accent on navy, soft fill on light)
TONE = {
    'cyan':  ('#0E6F91', '#4FD2E8', '#E9F2F6'),
    'mint':  ('#00794A', '#00FF87', '#E8F3EE'),
    'gold':  ('#8A6410', '#E6C178', '#F5F0E4'),
    'azure': ('#2A62BE', '#C9D9FF', '#EAEFF9'),
}
KEYTONE = {b['key']: b['tone'] for b in BUNDLES}

CSS = """
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
@page { size: A4; margin: 0; }
html, body { font-family: 'Inter', sans-serif; background: #555;
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }

.page { width: 210mm; height: 297mm; position: relative; overflow: hidden;
  display: flex; flex-direction: column; page-break-after: always; }
.page:last-child { page-break-after: auto; }
.light { background: #FAFAFA; color: #1A1E47; }
.dark  { background: #1A1E47; color: #EDEFF8; }

.head2 { padding: 40px 54px 0; display: flex; align-items: center; justify-content: space-between; }
.logo2 { height: 21px; width: auto; }
.pnum { font-size: 10px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; color: #8E95BC; }
.light .pnum { color: #6E739A; }

.body { flex: 1; padding: 22px 54px 0; display: flex; flex-direction: column; }
.fill { flex: 1 1 0; min-height: 0; max-height: 118px; }
.fillc { flex: 1 1 0; }
.air { flex: 1 1 0; min-height: 0; max-height: 96px; }
.gap { height: 24px; }

.lab { font-size: 11.1px; font-weight: 700; letter-spacing: 0.12em; line-height: 1.25; text-transform: uppercase;
  color: #8A6410; margin-bottom: 7px; }
.dark .lab { color: #00FF87; }
.p { font-size: 15.8px; line-height: 1.44; color: #4A5074; max-width: 154mm; }
.dark .p { color: #C9CDE4; }
.lede { font-size: 19.9px; line-height: 1.34; font-weight: 500; color: #1A1E47;
  max-width: 154mm; }
.dark .lede { color: #D5D9EC; }
.rule { height: 1px; background: #D5D4CE; margin: 20px 0; }
.rule.tight { margin: 12px 0; }
.dark .rule { background: #2E3563; }

.big { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 40.4px;
  line-height: 1.1; letter-spacing: -0.012em; color: #1A1E47; }
.dark .big { color: #FFFFFF; }

.cap { font-size: 12.4px; line-height: 1.5; color: #40466B; max-width: 130mm; }
.dark .cap { color: #C9CDE4; }

.verdict { font-family: 'Lora', serif; font-style: italic; font-weight: 600;
  font-size: 19.9px; max-width: 160mm; line-height: 1.34; color: #1A1E47; }
.dark .verdict { color: #FFFFFF; }

/* ---------- module list ---------- */
.mods { display: grid; grid-template-columns: repeat(2, 1fr); gap: 11px 14px; }
.mods.ext { grid-template-columns: repeat(2, 1fr); gap: 13px 26px; }
.mod { border-top: none; border-left: 3px solid var(--acc, #C9C8C2);
  background: var(--soft, transparent); border-radius: 0 4px 4px 0;
  padding: 11px 14px 12px; }
.mods.ext .mod { border-left: none; background: none; border-radius: 0;
  border-top: 1px solid #DEDDD7; padding: 9px 0 0; }
.mod.wide { grid-column: 1 / -1; }
.dark .mod { border-top-color: #39406E; }
.modname { font-size: 17.7px; font-weight: 700; line-height: 1.22; margin-bottom: 6px;
  letter-spacing: -0.005em; }
.mods.ext .modname { font-size: 14px; font-weight: 700; letter-spacing: 0.04em;
  line-height: 1.3; color: #2E3457; margin-bottom: 4px; }
.modwhat { font-size: 14px; line-height: 1.45; color: #4A5074; }
.mods.ext .modwhat { font-size: 12.9px; line-height: 1.42; color: #5A6085; }
.dark .modwhat { color: #C9CDE4; }

/* ---------- the at-a-glance matrix ---------- */
.matrix { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.mcol { display: flex; flex-direction: column; }
.mhead { border-top: 3px solid; padding-top: 10px; margin-bottom: 12px; height: 52px; }
.mname { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 25.2px; line-height: 1.06; }
.mtag { font-size: 11.1px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
  line-height: 1.25; color: #6E6C64; margin-top: 7px; }
.msub { font-size: 11.1px; font-weight: 700; letter-spacing: 0.12em; line-height: 1.25; text-transform: uppercase;
  color: #6B6961; margin: 0 0 8px; }
.msub.second { margin-top: 0; }
.mcore { height: 226px; }
.mitem { font-size: 12.4px; line-height: 1.2; color: #40466B; padding-left: 12px;
  position: relative; margin-bottom: 6px; }
.mitem::before { content: ''; position: absolute; left: 0; top: 5px; width: 3px; height: 3px;
  border-radius: 50%; background: var(--d, #8A8880); }

.mod.research { border-left-style: dashed; border-top: none; }
.research .modname::after { content: 'Research'; display: inline-block; margin-left: 8px;
  font-family: 'Inter', sans-serif; font-size: 11.1px; font-weight: 700; letter-spacing: 0.12em;
  text-transform: uppercase; color: #8A6410; vertical-align: 1px; }
.mfig { border-top: 2px solid; padding-top: 12px; margin-top: auto; height: 142px; }
.mfignum { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 25.2px; line-height: 1; }
.mfigwhat { font-size: 12.4px; line-height: 1.32; color: #4A5074; margin-top: 6px; }

/* ---------- the lifecycle band ---------- */
.bandbars { display: grid; gap: 4px; margin-bottom: 8px; }
.bandbar { height: 9px; }
.bandcols { display: grid; gap: 10px; }
.bandname { font-size: 15.8px; font-weight: 700; line-height: 1.2; margin-bottom: 7px; }
.bandstage { font-size: 12.4px; line-height: 1.28; color: #4A5074; }
.minibar { display: grid; gap: 4px; }
.minibar .bandbar { height: 9px; }
.ministage { display: grid; margin-top: 9px; }
.ministage p { font-size: 9.6px; line-height: 1.45; color: #5A6085; }
.bandspine { display: flex; align-items: center; gap: 12px; margin-top: 13px; }
.bandspine .ln { flex: 1; height: 1px; background: #C9C8C2; }
.bandspine .tx { font-family: 'Lora', serif; font-style: italic; font-size: 14px; color: #4A5074;
  white-space: nowrap; }

/* ---------- use cases: the desks that own the work ---------- */
.desks { font-size: 14px; line-height: 1.46; color: #4A5074; max-width: 135mm; }
.ucl { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0 26px; }
.uclrow { display: flex; justify-content: space-between; gap: 12px; align-items: baseline;
  border-top: 1px solid #E4E3DE; padding: 8px 0; }
.uclwork { font-size: 11px; font-weight: 600; color: #1A1E47; }
.ucldesk { font-size: 9.6px; color: #6B6961; text-align: right; white-space: nowrap; }

/* ---------- impact figures ---------- */
.figs { display: grid; gap: 11px; grid-auto-rows: minmax(84px, 92px); }
.fig { background: #2B3273; border: 1px solid #434A80; border-radius: 4px;
  padding: 20px 24px; display: grid; grid-template-columns: 170px 1fr 130px; gap: 22px;
  align-items: center; }
.fdrive { font-size: 12.4px; line-height: 1.38; color: #C2C8E8; text-align: right;
  border-left: 1px solid #39406E; padding-left: 18px; }
.fdrive b { display: block; font-size: 11.1px; font-weight: 700; letter-spacing: 0.12em;
  text-transform: uppercase; color: #9AA1D0; margin-bottom: 4px; }
.fnum { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 31.9px;
  line-height: 1; white-space: nowrap; }
.ffrom { font-size: 12.4px; line-height: 1.38; color: #AAB1D4; margin-top: 7px; }
.fwhat { font-size: 15.8px; line-height: 1.38; color: #C9CDE4; }

.startbox { border-left: 2px solid #00FF87; padding: 2px 0 2px 16px; }
.startname { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 25.2px;
  line-height: 1.14; color: #FFFFFF; margin-bottom: 8px; }
.startwhat { font-size: 15.8px; line-height: 1.42; color: #C9CDE4; max-width: 154mm; }

/* ---------- steps ---------- */
.steps { display: grid; grid-template-columns: repeat(2, 1fr); gap: 26px 30px; }
.steps.card { gap: 11px 14px; }
.steps.three { grid-template-columns: repeat(3, 1fr); }
.step { border-top: 1px solid #D5D4CE; padding-top: 10px; }
.steps.card .step { border-top: none; border-left: 3px solid var(--acc, #C9C8C2);
  background: var(--soft, transparent); border-radius: 0 4px 4px 0;
  padding: 11px 14px 12px; }
.dark .step { border-top-color: #39406E; }
.swhen { font-size: 11.1px; font-weight: 700; letter-spacing: 0.12em; line-height: 1.25; text-transform: uppercase;
  color: #8A6410; margin-bottom: 5px; }
.dark .swhen { color: #00FF87; }
.sname { font-size: 17.7px; font-weight: 700; line-height: 1.22; letter-spacing: -0.005em;
  margin-bottom: 6px; }
.steps.three.axes .sname { font-size: 15.8px; }
.dark .sname { color: #FFFFFF; }
.swhat { font-size: 14px; line-height: 1.42; color: #4A5074; }
.dark .swhat { color: #C9CDE4; }
.step.num { border-top-width: 2px; }
.sdial { font-family: 'JetBrains Mono', monospace; font-size: 12.4px; font-weight: 700;
  color: #8A6410; margin-bottom: 5px; letter-spacing: 0.12em; }
.sname.sm { font-size: 17.7px; }

/* ---------- the action path ---------- */
.path { display: grid; grid-template-columns: repeat(2, 1fr); gap: 30px 26px;
  border-top: 1px solid #D5D4CE; }
.pstep { padding: 18px 18px 0 0; position: relative; }
.pstep::before { content: ''; position: absolute; top: -5px; left: 0; width: 9px; height: 9px;
  border-radius: 50%; background: #FAFAFA; border: 2px solid #1A1E47; }
.pstep.on::before { background: #00794A; border-color: #00794A; }
.pname { font-size: 17.7px; font-weight: 700; line-height: 1.25; margin-bottom: 7px; }
.pwhat { font-size: 14px; line-height: 1.42; color: #4A5074; }

.eng { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0 28px; }
.engrow { display: grid; grid-template-columns: 24px 142px 1fr; gap: 10px; align-items: baseline;
  border-top: 1px solid #E4E3DE; padding: 9px 0; }
.engno { font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 700; color: #8A6410; }
.engname { font-size: 11px; font-weight: 700; color: #1A1E47; }
.engwhat { font-size: 10px; line-height: 1.45; color: #4A5074; }

/* ---------- cover ---------- */
.coverart { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  opacity: 0.5; }
.page .head2, .page .cover, .page .body, .page .foot-thin { position: relative; z-index: 1; }
.cover { flex: 1; padding: 0 54px; display: flex; flex-direction: column; justify-content: center; }
.covertitle { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 60px;
  line-height: 1.02; letter-spacing: -0.02em; color: #FFFFFF; }
.coverrule { height: 2px; width: 72px; background: #00FF87; margin: 26px 0; }

.badges { display: flex; align-items: center; gap: 30px; padding: 2px 0; }
.badges img { height: 31px; width: auto; opacity: 0.84; }
.badges img:first-child { height: 27px; }


/* ---------- composed rhythm: four fixed bands, not sprung flex ---------- */
.b24 { height: 20px; } .b40 { height: 26px; } .b64 { height: 52px; } .b52 { height: 40px; } .b96 { height: 96px; }

/* ---------- the accent plate: one dark object on every light bundle page -- */
.topsplit { display: grid; grid-template-columns: 1fr 74mm; gap: 12mm;
  margin-right: -54px; align-items: start; }
.plate { position: relative; height: 72mm; border-radius: 4px 0 0 4px; overflow: hidden;
  background: #1A1E47; display: flex; flex-direction: column; justify-content: flex-end;
  padding: 0 20px 22px; }
.plate img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  opacity: 0.52; }
.plate::before { content: ''; position: absolute; inset: 0; z-index: 0;
  background: linear-gradient(to top, rgba(26,30,71,0.94) 0%, rgba(26,30,71,0.74) 38%,
              rgba(26,30,71,0) 70%); }
.plate .pl, .plate .pn, .plate .pw { position: relative; z-index: 1; }
.pl { font-size: 11.1px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
  color: #8E95BC; margin-bottom: 10px; }
.pn { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 40.4px; line-height: 0.98;
  margin-bottom: 9px; }
.pw { font-size: 14px; line-height: 1.38; color: #D5D9EC; max-width: 56mm; }

/* ---------- the at-a-glance columns become four quiet tinted panels ------- */
.mcol.panel { border-radius: 4px; padding: 0 16px 10px; }
.mcol.panel .mhead { margin-left: -16px; margin-right: -16px; padding: 10px 16px 0; }


/* ---------- a drawn path: the one mechanism in the document ------------- */
.flow { position: relative; padding-top: 26px; }
.flow::before { content: ''; position: absolute; top: 6px; left: 0; right: 0; height: 1px;
  background: #C9C8C2; }
.flowrow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.fstep { position: relative; }
.fstep::before { content: ''; position: absolute; top: -26px; left: 0; width: 11px; height: 11px;
  border-radius: 50%; background: #00794A; border: 2px solid #FAFAFA; }
.fname { font-size: 15.8px; font-weight: 700; line-height: 1.26; margin-bottom: 5px; }
.fwhen { font-size: 12.9px; line-height: 1.4; color: #4A5074; }

/* ---------- a scale drawn as a scale ------------------------------------ */
.dial { height: 5px; border-radius: 2px; margin: 4px 0 9px;
  background: linear-gradient(to right, #D5D4CE, #C9A227 34%, #8A6410 67%, #00794A); }
.dialends { display: flex; justify-content: space-between; margin-bottom: 14px; }
.dialends span { font-size: 11.1px; font-weight: 700; letter-spacing: 0.12em;
  text-transform: uppercase; color: #6E6C64; }
.modes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
.mode { border-top: 2px solid var(--m); padding-top: 10px; }
.mname2 { font-size: 15.8px; font-weight: 700; line-height: 1.26; margin-bottom: 5px; }
.mwhat2 { font-size: 12.9px; line-height: 1.42; color: #4A5074; }

/* ---------- a ledger, for rows that are data -------------------------- */
.ledger { border-top: 1px solid #D5D4CE; }
.lrow { display: grid; grid-template-columns: 62mm 1fr; gap: 14px; align-items: baseline;
  border-bottom: 1px solid #E4E3DE; padding: 11px 0; }
.lname { font-size: 15.8px; font-weight: 600; color: #1A1E47; }
.lwhat { font-size: 12.9px; line-height: 1.42; color: #5A6085; }


/* ---------- the time axis: one continuous run, drawn ------------------- */
.axis { display: grid; grid-template-columns: repeat(6, 1fr); position: relative;
  padding-top: 24px; }
.axis::before { content: ''; position: absolute; top: 5px; left: 0; width: 50%; height: 3px;
  background: #00794A; border-radius: 2px; }
.axis::after { content: ''; position: absolute; top: 6px; left: 50%; right: 0; height: 1px;
  background: #C9C8C2; }
.stop { position: relative; padding-right: 16px; }
.stop::before { content: ''; position: absolute; top: -24px; left: 0; width: 9px; height: 9px;
  border-radius: 50%; background: #00794A; }
.stop.later::before { background: #FAFAFA; border: 2px solid #A9A79E; top: -23px; }
.swhen2 { font-size: 11.1px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
  color: #8A6410; margin-bottom: 5px; height: 26px; }
.sname2 { font-size: 15.8px; font-weight: 700; line-height: 1.24; margin-bottom: 5px;
  height: 40px; }
.swhat2 { font-size: 12.9px; line-height: 1.4; color: #4A5074; }

/* ---------- a checklist, for the only block the reader must act on ------ */
.check { display: grid; gap: 12px; }
.crow { display: grid; grid-template-columns: 16px 46mm 1fr; gap: 12px; align-items: baseline; }
.cbox { width: 9px; height: 9px; border: 1.5px solid #8A6410; }
.cname { font-size: 15.8px; font-weight: 600; color: #1A1E47; }
.cwhat { font-size: 12.9px; line-height: 1.42; color: #5A6085; }

/* ---------- a plain run of items, where prose hid a list --------------- */
.runlist { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px 26px; }
.runlist p { font-size: 13px; color: #40466B; padding-left: 13px; position: relative; }
.runlist p::before { content: ''; position: absolute; left: 0; top: 7px; width: 4px; height: 4px;
  background: #8A6410; }

/* ---------- foot ---------- */
.foot-thin { border-top: 1px solid #D5D4CE; margin: 0 54px; padding: 12px 0 38px;
  display: flex; justify-content: space-between;
  font-size: 8.6px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #6E739A; }
.dark .foot-thin { border-top-color: #2E3563; color: #8E95BC; }
"""

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>KrimOS — Product Catalogue</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lora:ital,wght@0,400;0,600;1,600&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@700&display=swap" rel="stylesheet">
<style>%s</style>
</head>
<body>
""" % CSS


def head(label, dark=False):
    return ('  <div class="head2">\n'
            '    <img class="logo2" src="assets/KRIM-horizontal-%s.svg" alt="Krim">\n'
            '    <span class="pnum">%s</span>\n'
            '  </div>\n' % ('mint' if dark else 'black', label))


def foot(left, right="krim.ai"):
    return ('  <div class="foot-thin"><span>%s</span><span>%s</span></div>\n' % (left, right))


def page(inner, dark=False):
    return '<div class="page %s">\n%s</div>\n\n' % ('dark' if dark else 'light', inner)


def steps(items, cls='', acc=None, soft=None, name_colour=None):
    """items: (eyebrow, name, text). With acc/soft it renders as the house card."""
    out = ''
    style = ''
    if acc:
        cls = (cls + ' card').strip()
        style = ' style="--acc:%s; --soft:%s"' % (acc, soft or 'transparent')
    nc = ' style="color:%s"' % name_colour if name_colour else ''
    for w, n, t in items:
        eyebrow = '<p class="swhen">%s</p>' % w if w else ''
        out += ('      <div class="step"%s>%s'
                '<p class="sname"%s>%s</p><p class="swhat">%s</p></div>\n'
                % (style, eyebrow, nc, n, t))
    return '    <div class="steps %s">\n%s    </div>\n' % (cls, out)


P = []


# ─────────────────────────────────────────────────────────────────────────────
# SEQUENCE, after the three-expert review of 2026-11-30.
#   1 cover · 2 what it is · 3 who controls it · 4 at a glance ·
#   5-12 the four bundles · 13 how you start · 14 where it runs and what it
#   costs · 15 close.
# Governance sits at 3 because "my data, my keys, my autonomy setting" is the
# permission slip to read the catalogue, and it used to arrive nine pages after
# the objection it answers. Cut in this pass, for repetition and nothing else:
# the two control cards that reprinted the action path verbatim, the four
# one-file walks, the six procurement stages, three of four basis captions, the
# desk table that reprinted module names, and the recognitions row.
# ─────────────────────────────────────────────────────────────────────────────
TOTAL_STAGES = sum(len(st.replace('&middot;', '·').split('·'))
                   for _, _, st in LIFECYCLE)


def band():
    """The lifecycle band, full width, on the at-a-glance page only. The mini
    version on each bundle page was a repeated graphic: the bundle's own tagline
    already places it in the loan, and the page needs the height."""
    bars, spans, total = '', '', 0
    for key, name, stages in LIFECYCLE:
        parts = [t.strip() for t in stages.replace('&middot;', '·').split('·')]
        n = len(parts); total += n
        acc, _, _ = TONE[KEYTONE[key]]
        bars += ('        <div class="bandbar" style="background:%s; grid-column: span %d"></div>\n'
                 % (acc, n))
        spans += ('        <div style="grid-column: span %d">\n'
                  '          <p class="bandstage" style="color:%s">%s</p>\n'
                  '        </div>\n' % (n, acc, ' &middot; '.join(parts)))
    return ('    <div class="bandbars" style="grid-template-columns: repeat(%d, 1fr)">\n%s'
            '    </div>\n' % (total, bars), spans, total)


bars, spans, TOTAL = band()

# The scale is the governance argument; on four columns it reads as a dial.
MODEWHAT = {
  'Human in the loop': 'Nothing fires without a click.',
  'Copilot':           'Drafted, and an officer sends.',
  'Oversight':         'It runs, and a supervisor can hold it.',
  'Autonomous':        'It runs inside the gate; exceptions reach an officer.',
}

P = []

# ═══ 1 · cover ═══
P.append(page(
  '  <img src="assets/layers-cover-baked.jpg" alt="" aria-hidden="true" class="coverart">\n'
  '  <div class="head2"><img class="logo2" style="height:30px" '
  'src="assets/KRIM-horizontal-mint.svg" alt="Krim"><span class="pnum"></span></div>\n'
  '  <div class="cover">\n'
  '    <p class="lab">Product catalogue</p>\n'
  '    <p class="covertitle">What KrimOS<br>runs for a lender.</p>\n'
  '    <div class="coverrule"></div>\n'
  '    <p class="lede" style="max-width:124mm">KrimOS runs a lender\'s whole loan lifecycle, '
  'from first enquiry to closed account. Every action its co-workers take is proved against '
  'your rules before it fires, and recorded with the reasoning behind it. Lending, Servicing, '
  'Collections, Treasury.</p>\n'
  '  </div>\n'
  + foot('Krim &middot; Product catalogue', 'November 2026'), dark=True))

# ═══ 2 · what it is ═══
CARDS = CONTROL
ctl = ''.join(
  '      <div class="mod%s%s" style="--acc:#1A1E47; --soft:#EFEFEA">'
  '<p class="modname">%s</p><p class="modwhat">%s</p></div>\n'
  % (' research' if n.startswith('Kovida') else '',
     ' wide' if i == len(CARDS) - 1 and len(CARDS) % 2 else '', n, w)
  for i, (n, w) in enumerate(CARDS))
P.append(page(
  head('KrimOS') +
  '  <div class="body">\n'
  '    <p class="lab">What it is</p>\n'
  '    <p class="big">One runtime under every<br>piece of the operation.</p>\n'
  '    <div class="rule"></div>\n'
  '    <p class="lede">KrimOS is the agent operating system for safe automation of '
  'end-to-end lending operations. It runs a workforce of AI co-workers: each one holds a '
  'defined job, on a defined channel, under your rules, and does the repeatable work across '
  'the loan lifecycle alongside the people already doing it.</p>\n'
  '    <div class="b64"></div>\n'
  '    <p class="lab">What happens to one action a co-worker takes</p>\n'
  '    <div class="flow"><div class="flowrow">\n'
  '      <div class="fstep"><p class="fname">It is proposed</p>'
  '<p class="fwhen">From an action library, checks encoded in the action.</p></div>\n'
  '      <div class="fstep"><p class="fname">The gate decides</p>'
  '<p class="fwhen">Tested against your policy, conduct and consent rules.</p></div>\n'
  '      <div class="fstep"><p class="fname">It runs, or it is refused</p>'
  '<p class="fwhen">A failed check blocks it and names an officer.</p></div>\n'
  '      <div class="fstep"><p class="fname">The record is written</p>'
  '<p class="fwhen">Action, reasoning, rule and outcome, append-only.</p></div>\n'
  '    </div></div>\n'
  '    <div class="rule"></div>\n'
  '    <p class="verdict">The co-workers are why the work gets done. The gate underneath is '
  'why you can let them do it.</p>\n'
  '  </div>\n' + foot('Krim &middot; Product catalogue', '02')))

# ═══ 3 · the base ═══
# Every bundle is bought on top of this. Named, and said by job: the owner's
# call was both, so a reader who knows the stack and one who does not both land.
P.append(page(
  head('The base') +
  '  <div class="body">\n'
  '    <p class="lab">What every bundle includes</p>\n'
  '    <p class="big">One base. Four bundles<br>bought on top of it.</p>\n'
  '    <div class="rule"></div>\n'
  '    <p class="lede">No bundle is sold without the command centre your teams work in, the '
  'advisor your customers meet, the gate that clears every action and the record that proves '
  'it.</p>\n'
  '    <div class="b40"></div>\n'
  '    <div class="mods">\n' + ctl + '    </div>\n'
  '  </div>\n' + foot('Krim &middot; Product catalogue', '03')))

# ═══ 4 · who controls it — the autonomy scale gets the room it was denied ═══
DIALS = ['#D5D4CE', '#C9A227', '#8A6410', '#00794A']
auto = ('    <div class="dial"></div>\n'
        '    <div class="dialends"><span>Tightest</span><span>Fullest</span></div>\n'
        '    <div class="modes">\n' + ''.join(
  '      <div class="mode" style="--m:%s"><p class="mname2">%s</p>'
  '<p class="mwhat2">%s</p></div>\n' % (c, n, MODEWHAT[n])
  for (n, _), c in zip(AUTONOMY, DIALS)) + '    </div>\n')
P.append(page(
  head('Control') +
  '  <div class="body">\n'
  '    <p class="lab">Who controls it</p>\n'
  '    <p class="big">Your rules, your keys,<br>your risk appetite.</p>\n'
  '    <div class="rule"></div>\n'
  '    <p class="lede">A lender hands KrimOS nothing it has not chosen to hand over. The '
  'rules, the keys, the risk appetite and the borrower relationship stay where they are, and '
  'the record proves it.</p>\n'
  '    <div class="b64"></div>\n'
  '    <p class="lab">How much autonomy a workload gets, and who sets it</p>\n'
  + auto +
  '    <p class="cap" style="margin-top:16px">The mode is a runtime setting, held per '
  'workflow, per segment or per risk band. A workload only moves along it when your numbers '
  'say it has earned the step, and only when you move it.</p>\n'
  '    <div class="b64"></div>\n'
  '    <p class="lab">What stays yours</p>\n'
  + steps([('', n, t) for n, t in KEEPS], acc='#1A1E47', soft='#EFEFEA') +
  '  </div>\n' + foot('Krim &middot; Product catalogue', '04')))

# ═══ 5 · at a glance ═══
for i, b in enumerate(BUNDLES):
    b['page'] = '%02d' % (6 + i * 2)

# The plate carries the numeral and a label; the facing page carries the claim.
PLATELABEL = {
  'lending':     'Lead to application',
  'servicing':   'Contacts resolved without a person',
  'collections': 'Screened before it runs',
  'treasury':    'Mandates registered electronically',
}


def short(t):
    """The index caption is a label, not the claim. First clause only."""
    t = t.split(',')[0].strip()
    return t[0].upper() + t[1:]


cols = ''
for b in BUNDLES:
    acc, _, soft = TONE[b['tone']]
    items = ''.join('        <div class="mitem" style="--d:%s">%s</div>\n' % (acc, n)
                    for n, _ in b['core'])
    v, frm, what = b['impact'][0]
    cols += ('      <div class="mcol panel" style="background:%s">\n'
             '        <div class="mhead" style="border-top-color:%s">\n'
             '          <p class="mname" style="color:%s">%s</p>\n'
             '          <p class="mtag">Page %s</p>\n'
             '        </div>\n'
             '        <p class="msub">Core modules</p>\n'
             '        <div class="mcore">\n%s        </div>\n'
             '        <p class="msub second">Extended</p>\n'
             '        <p class="mfigwhat" style="margin-top:0">%d more modules, '
             'described on page %s.</p>\n'
             '        <div class="mfig" style="border-top-color:%s">\n'
             '          <p class="msub" style="margin-bottom:6px">Modelled at full deployment</p>\n'
             '          <p class="mfignum" style="color:%s">%s</p>\n'
             '          <p class="mfigwhat">%s</p>\n'
             '        </div>\n'
             '      </div>\n' % (soft, acc, acc, b['name'], b['page'], items,
                                 len(b['extended']), b['page'], acc, acc, v,
                                 short(what)))

desks = ''.join('      <div><p class="mfigwhat" style="margin-top:0; color:%s">%s</p>'
                '<p class="mfigwhat" style="margin-top:4px">%s</p></div>\n'
                % (TONE[b['tone']][0], b['name'], DESKS[b['key']]) for b in BUNDLES)
CAP5 = (BASIS + ' Core is what a first deployment in that bundle covers.')
P.append(page(
  head('At a glance') +
  '  <div class="body">\n'
  '    <p class="lab">The catalogue</p>\n'
  '    <p class="big">Every stage between a first enquiry<br>'
  'and a closed account.</p>\n'
  '    <div class="rule"></div>\n'
  '    <div class="matrix">\n' + cols + '    </div>\n'
  '    <div class="b40"></div>\n'
  '    <p class="lab">Whose budget carries this work today</p>\n'
  '    <div class="matrix">\n' + desks + '    </div>\n'
  '    <div class="b40"></div>\n'
  '    <p class="lab">The four bundles are one lifecycle, in the order a loan meets them</p>\n'
  + bars +
  '    <div class="bandcols" style="grid-template-columns: repeat(%d, 1fr)">\n%s    </div>\n'
  '    <div class="rule"></div>\n'
  '    <p class="cap" style="max-width:150mm">%s</p>\n'
  '  </div>\n' % (TOTAL, spans, CAP5) + foot('Krim &middot; Product catalogue', '05')))

# ═══ 5-12 · the four bundles, two pages each ═══
pn = 6
for b in BUNDLES:
    acc, nacc, soft = TONE[b['tone']]
    v, frm, what = b['impact'][0]

    core = ''.join('      <div class="mod" style="--acc:%s; --soft:%s">'
                   '<p class="modname" style="color:%s">%s</p>'
                   '<p class="modwhat">%s</p></div>\n' % (acc, soft, acc, n, w)
                   for n, w in b['core'])
    ext = ''.join('      <div class="mod"><p class="modname">%s</p>'
                  '<p class="modwhat">%s</p></div>\n' % (n, GLOSS.get(n, ''))
                  for n, _ in b['extended'])

    P.append(page(
      head(b['name']) +
      '  <div class="body">\n'
      '    <div class="topsplit">\n'
      '      <div>\n'
      '        <p class="lab">Bundle</p>\n'
      '        <p class="big" style="color:%s; font-size:52px; line-height:1.0">%s</p>\n'
      '        <p class="lede" style="margin-top:10px">%s</p>\n'
      '        <div class="b24"></div>\n'
      '        <p class="p">%s</p>\n'
      '      </div>\n'
      '      <div class="plate">\n'
      '        <img src="assets/plate-%s.jpg" alt="" aria-hidden="true">\n'
      '        <p class="pl">What it moves</p>\n'
      '        <p class="pn" style="color:%s">%s</p>\n'
      '        <p class="pw">%s</p>\n'
      '      </div>\n'
      '    </div>\n'
      '    <div class="b40"></div>\n'
      '    <p class="lab">Core modules</p>\n'
      '    <div class="mods">\n%s    </div>\n'
      '    <div class="b40"></div>\n'
      '    <p class="lab">Extended modules</p>\n'
      '    <div class="mods ext">\n%s    </div>\n'
          '  </div>\n' % (acc, b['name'], b['tagline'], b['job'], b['key'], nacc, v,
                      PLATELABEL[b['key']], core, ext)
      + foot('Krim &middot; ' + b['name'], '%02d' % pn)))
    pn += 1

    basiscap = ('Figures modelled at full deployment on a book of 100,000 active loans, '
                'not measured. Screening every co-worker action before it runs is how the '
                'runtime is built. Full basis on page 05.'
                if b['key'] == 'collections' else
                'Modelled at full deployment on a book of 100,000 active loans, not '
                'measured. Full basis on page 05.')
    drv = DRIVERS[b['key']]
    n = len(b['impact'])
    row, num = {3: (154, 45.5), 4: (122, 40.4)}.get(n, (108, 31.9))
    # a text-figure ("Every action") is a phrase, not a numeral: it stays on the
    # small step so it cannot outrun its column.
    nums = [num if v2[0].isdigit() else 31.9 for v2, _, _ in b['impact']]
    # the widest value sets the first column: a phrase set with white-space:
    # nowrap will otherwise run straight into its own description.
    widest = max(len(v2) for v2, _, _ in b['impact'])
    c1 = 220 if widest > 8 else 170
    figs = ''.join(
      '      <div class="fig" style="border-left:3px solid %s; '
      'grid-template-columns:%dpx 1fr 158px">'
      '<div><p class="fnum" style="color:%s; font-size:%.1fpx">%s</p>'
      '<p class="ffrom">%s</p></div><p class="fwhat">%s</p>'
      '<p class="fdrive"><b>Moved by</b>%s</p></div>\n'
      % (nacc, c1, nacc, nums[i], v2, f, w2, drv[i]) for i, (v2, f, w2) in enumerate(b['impact']))
    P.append(page(
      head(b['name'], dark=True) +
      '  <div class="body">\n'
      '    <p class="lab">What it moves</p>\n'
      '    <p class="big" style="font-size:35.9px">%s</p>\n'
      '    <div class="rule"></div>\n'
      '    <div class="figs" style="grid-auto-rows:%dpx">\n%s    </div>\n'
      '    <p class="cap" style="margin-top:14px">%s</p>\n'
      '    <div class="b40"></div>\n'
      '    <div class="startbox">\n'
      '      <p class="lab" style="margin-bottom:10px">Where to start in this bundle</p>\n'
      '      <p class="startname">%s</p>\n'
      '      <p class="startwhat">%s</p>\n'
      '    </div>\n'
          '    <div class="rule"></div>\n'
      '    <p class="cap">%s</p>\n'
      '  </div>\n' % (EXTRA[b['key']]['headline'], row, figs, basiscap, b['start'][0], b['start'][1],
                      b['note'] if b['key'] != 'treasury' else
                      'Money leaves on your authority, under maker-checker, with eligibility '
                      'proved while the funds are still yours. It is the last thing a lender '
                      'hands over, and the only one that cannot be taken back.')
      + foot('Krim &middot; ' + b['name'], '%02d' % pn), dark=True))
    pn += 1

# ═══ 14 · the boundaries ═══
# Scope creep is the sharpest question a module catalogue gets. The answer was
# the bottom quarter of a page; it gets its own, and absorbs the two boundary
# statements that were stranded on pages 11 and 14.
P.append(page(
  head('Boundaries') +
  '  <div class="body">\n'
  '    <p class="lab">What it does not do</p>\n'
  '    <p class="big">The edges, stated<br>before you ask for them.</p>\n'
  '    <div class="rule"></div>\n'
  '    <p class="lede">A catalogue of modules invites one question above all others: how '
  'much of my operation does this intend to replace? These four lines decide the shape of '
  'every engagement.</p>\n'
  '    <div class="b64"></div>\n'
  + steps([('', n, t) for n, t in NOTDO], acc='#8A6410', soft='#F5F0E4',
          name_colour='#8A6410') +
  '    <div class="b64"></div>\n'
  '    <p class="lab">Frameworks the architecture is designed around</p>\n'
  '    <div class="runlist">\n' + ''.join(
      '      <p>%s</p>\n' % f for f in FRAMEWORKS) + '    </div>\n'
  '    <p class="cap" style="margin-top:14px">Certification status is a separate '
  'conversation and we will have it straight with you.</p>\n'
  '    <div class="rule"></div>\n'
  '    <p class="verdict">You can plan around a limit you can see.</p>\n'
  '  </div>\n' + foot('Krim &middot; Product catalogue', '14')))

# ═══ 15 · how you start ═══
P.append(page(
  head('Adoption') +
  '  <div class="body">\n'
  '    <p class="lab">How you start</p>\n'
  '    <p class="big">You begin with one workflow<br>and the number it has to beat.</p>\n'
  '    <div class="rule"></div>\n'
  '    <p class="lede">A lending operation is made of a few dozen repeatable workloads. '
  'Nobody adopts them all at once. You take the one your board is already asking about, '
  'prove the gate on it against today\'s number, and widen from there.</p>\n'
  '    <div class="b64"></div>\n'
  '    <p class="lab">From pilot to operation</p>\n'
  '    <div class="axis">\n' + ''.join(
      '      <div class="stop%s"><p class="swhen2">%s</p><p class="sname2">%s</p>'
      '<p class="swhat2">%s</p></div>\n' % ('' if live else ' later', w, n, t)
      for w, n, t, live in TIMEAXIS) + '    </div>\n'
  '    <div class="b64"></div>\n'
  '    <p class="lab">What you bring</p>\n'
  '    <div class="check">\n' + ''.join(
      '      <div class="crow"><span class="cbox"></span>'
      '<span class="cname">%s</span><span class="cwhat">%s</span></div>\n' % (n, t)
      for n, t in BRING) + '    </div>\n'
  '    <div class="rule"></div>\n'
  '    <p class="verdict">Ninety days in, the argument stops being ours. You have your own '
  'numbers, on your book, with the record that produced them.</p>\n'
  '  </div>\n' + foot('Krim &middot; Product catalogue', '15')))

# ═══ 16 · where it runs and what it costs ═══
DEP = [d for d in DEPLOYMENT if d[0] != 'The frameworks it is built around']
dep = ''.join('      <div class="mod" style="--acc:#2A62BE; --soft:#EAEFF9">'
              '<p class="modname" style="color:#2A62BE">%s</p>'
              '<p class="modwhat">%s</p></div>\n' % (n, w) for n, w in DEP)
P.append(page(
  head('Deployment') +
  '  <div class="body">\n'
  '    <p class="lab">Where it sits</p>\n'
  '    <p class="big">Inside your perimeter,<br>above your system of record.</p>\n'
  '    <div class="b40"></div>\n'
  '    <div class="mods" style="grid-template-columns:1fr; gap:26px; max-width:154mm">\n' + dep + '    </div>\n'
  '    <div class="b24"></div>\n'
  '    <p class="lab">The rails that matter first</p>\n'
  '    <div class="runlist">\n' + ''.join('      <p>%s</p>\n' % r for r in RAILS) +
  '    </div>\n'
  '    <div class="b64"></div>\n'
  '    <p class="lab">How it is priced</p>\n'
  + steps([('', n, t) for n, t in PRICING], cls='three axes', acc='#2A62BE',
          soft='#EAEFF9', name_colour='#2A62BE') +
  '    <p class="cap" style="margin-top:14px">Nothing in this catalogue is a quotation.</p>\n'
  '  </div>\n' + foot('Krim &middot; Product catalogue', '16')))

# ═══ 17 · close ═══
close = steps([
    ('Two weeks', 'The deep-dive', 'Your policies, products and systems mapped with your '
     'team, and the integration scoped.'),
    ('Ninety days', 'The pilot', 'One real slice of your operation on ring-fenced data, '
     'measured against the baseline you set.'),
    ('Then', 'Your decision', 'Widen it, move it along the autonomy settings, or stop. From '
     'numbers rather than from a deck.'),
], cls='three')
P.append(page(
  '  <img src="assets/layers-close.jpg" alt="" aria-hidden="true" class="coverart" '
  'style="opacity:0.30; object-position: center bottom">\n' +
  head('', dark=True) +
  '  <div class="body">\n'
  '    <div class="fillc"></div>\n'
  '    <p class="lab">What happens next</p>\n'
  '    <p class="big" style="font-size:45.5px">Pick the workload your<br>board is already '
  'asking about.</p>\n'
  '    <div class="rule" style="margin:30px 0"></div>\n' + close +
  '    <div class="b40"></div>\n'
  '    <p class="lede" style="font-size:13px">Ask for the deep-dive at '
  '<span style="color:#6EF0B4">krim.ai</span>, and bring the workload with you.</p>\n'
  '    <div class="fillc"></div>\n'
  '    <div class="rule"></div>\n'
  '    <p class="cap" style="margin-bottom:16px">Krim is an NVIDIA Inception company, '
  'recognised by DPIIT Startup India and incubated at STPI.</p>\n'
  '    <p class="verdict">Validated before it acts. Smarter after it acts.</p>\n'
  '  </div>\n' + foot('Krim &middot; Product catalogue', 'krim.ai'), dark=True))

html = HEAD + ''.join(P) + '</body>\n</html>\n'
io.open(OUT, 'w', encoding='utf-8').write(html)
print('wrote %s - %d pages' % (OUT, html.count('class="page')))
