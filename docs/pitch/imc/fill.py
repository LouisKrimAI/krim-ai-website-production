"""
Fill the IMC 2026 pitch-deck template for Krim SSI Labs Private Limited.

Approach: replace run.text in place (never text_frame.text, which strips the
template's formatting). Geometry is left alone except where the template's own
placeholder does not fit real content -- those changes are marked GEOMETRY.
"""
from pptx import Presentation
from pptx.util import Inches, Pt
import copy

P = Presentation('imc_template.pptx')
S = list(P.slides)

def shapes(slide):
    return {sh.name: sh for sh in slide.shapes}

def set_text(sh, *lines):
    """Replace paragraph text, preserving each paragraph's run formatting.
    Extra template paragraphs are emptied; extra lines are appended by cloning
    the last paragraph's XML so formatting carries."""
    tf = sh.text_frame
    paras = tf.paragraphs
    while len(paras) < len(lines):
        new = copy.deepcopy(paras[-1]._p)
        paras[-1]._p.addnext(new)
        paras = tf.paragraphs
    for i, para in enumerate(paras):
        txt = lines[i] if i < len(lines) else ''
        runs = para.runs
        if not runs:
            continue
        runs[0].text = txt
        for r in runs[1:]:
            r.text = ''

def blank(sh):
    set_text(sh, '')

# ---------------------------------------------------------------- SLIDE 1
s = shapes(S[0])
set_text(s['Google Shape;17;p1'], 'Krim SSI Labs Private Limited')
set_text(s['Google Shape;18;p1'], 'KrimOS — the operating system for lending')
set_text(s['Google Shape;20;p1'], '11 December 2025  ·  Muzaffarpur, Bihar, India')
set_text(s['Google Shape;22;p1'], 'Artificial Intelligence in Telecom')
# authoring instruction replaced with the registered-entity identifier
set_text(s['Google Shape;25;p1'], 'CIN U62010BR2025PTC080620')

# Krim mark on the cover, in the navy field opposite the title block
from PIL import Image as _I
_w, _h = _I.open('krim-logo.png').size
logo_h = 1.15
logo_w = logo_h * (_w / _h)
S[0].shapes.add_picture('krim-logo.png', Inches(12.58 - logo_w), Inches(2.15),
                        width=Inches(logo_w), height=Inches(logo_h))

# ---------------------------------------------------------------- SLIDE 2
s = shapes(S[1])
set_text(s['Google Shape;37;p2'],
         'Krim builds KrimOS, the operating system for lending. AI co-workers run the loan lifecycle, '
         'from origination to collections, on every channel a borrower uses. Every action clears a '
         "policy gate before it executes, inside the lender's own perimeter.")
set_text(s['Google Shape;42;p2'],
         'Make AI safe enough to run a regulated lender’s operations end to end.')
set_text(s['Google Shape;47;p2'],
         'Lenders cannot deploy AI they cannot explain to an examiner, so pilots stall before '
         "they reach production.")
set_text(s['Google Shape;52;p2'],
         'Every action proven against policy before it executes, on infrastructure the customer controls.')
blank(s['Google Shape;53;p2'])

# ---------------------------------------------------------------- SLIDE 3
s = shapes(S[2])
# GEOMETRY: 93 words do not fit the template's 1.6in placeholder at 15pt.
desc = s['Google Shape;65;p3']
desc.top, desc.height = Inches(2.72), Inches(1.98)
set_text(desc,
         'KrimOS is the operating system for lending. Karta co-workers run the loan lifecycle — '
         'origination, underwriting support, servicing, hardship and collections — across voice, '
         'WhatsApp, SMS, email and in-app, in 50+ languages. They are composed from Kriya, a library '
         'of 500+ credit-native actions with the compliance checks built in. Before any action '
         'executes, Krim-Nyāya clears it against policy, fair-lending and contact rules, and blocks '
         'it if it fails. Kendra records each action, its reasoning and its outcome on one immutable '
         'ledger, which sharpens Kovida, the world lending model. It deploys inside the institution’s '
         'perimeter, above the core it already runs.')
for para in desc.text_frame.paragraphs:
    for r in para.runs:
        r.font.size = Pt(11.5)
# GEOMETRY: the label pills are 3.0in, too narrow to carry a label AND a value.
# Widened into the free column between the pills and the image box at 7.6in.
for lbl, val in (('66', '67'), ('68', '69'), ('70', '71')):
    for nm in (lbl, val):
        s[f'Google Shape;{nm};p3'].width = Inches(4.7)
set_text(s['Google Shape;67;p3'], 'Core technology / IP  ·  Krim-Nyāya, Navya-Nyāya formal logic')
set_text(s['Google Shape;69;p3'], 'TRL level  ·  6, relevant environment; 7 at go-live')
set_text(s['Google Shape;71;p3'], 'Problem solved  ·  AI that can act inside a regulated lender')
# product image replaces the placeholder box
ph = s['Google Shape;73;p3']
blank(ph)
_w, _h = _I.open('product-krimos.png').size
bx, by, bw, bh = 7.6, 2.35, 5.0, 3.6
iw = bw
ih = iw * (_h / _w)
S[2].shapes.add_picture('product-krimos.png', Inches(bx), Inches(by + (bh - ih) / 2),
                        width=Inches(iw), height=Inches(ih))
set_text(s['Google Shape;74;p3'],
         'KrimOS console — live compliance standing across every framework the institution is held to.')
set_text(s['Google Shape;75;p3'],
         'Export potential: one architecture, five encoded regulatory rulesets — India, United States, '
         'United Kingdom, Nigeria and Brazil. A new market is a new ruleset, not a new product.')

# ---------------------------------------------------------------- SLIDE 4
s = shapes(S[3])
set_text(s['Google Shape;89;p4'],
         'Stage: bootstrapped, founder-funded.',
         'Raised to date: no external capital.',
         'Cap table: no institutional investors. Preparing a seed round.')
set_text(s['Google Shape;92;p4'],
         'Next two quarters: minimum five design partners, across the full lending lifecycle and '
         'back-office operations.',
         'Use of funds: sovereign inference capacity, lifecycle coverage beyond collections, engineering.',
         "Through 2027: aggressive expansion with India's largest banks and NBFCs.")
# GEOMETRY: both cards grown so the third bullet sits inside the card
for nm in ('87', '90'):
    s[f'Google Shape;{nm};p4'].height = Inches(3.15)
for nm in ('89', '92'):
    s[f'Google Shape;{nm};p4'].height = Inches(2.25)
blank(s['Google Shape;93;p4'])

# ---------------------------------------------------------------- SLIDE 5
s = shapes(S[4])
diff = s['Google Shape;105;p5']
set_text(diff,
         'Validated before it acts — policy, fair-lending and contact rules clear before execution.',
         "Sovereign by design — data, models and orchestration run inside the customer's perimeter.",
         'One stack, whole lifecycle — customer-facing and back-office on one auditable record.')
for para in diff.text_frame.paragraphs:
    for r in para.runs:
        r.font.size = Pt(11.5)
set_text(s['Google Shape;108;p5'], '$49 Bn')
set_text(s['Google Shape;111;p5'], '$4.7 Bn')
set_text(s['Google Shape;107;p5'], 'TAM · lending operations')
set_text(s['Google Shape;110;p5'], 'SAM · India')
set_text(s['Google Shape;113;p5'], 'Benchmark vs. peers')
set_text(s['Google Shape;114;p5'], 'Pre-execution gate')
# competitor table: row 0 sits under the navy header shape, so it stays blank
tbl = [sh for sh in S[4].shapes if sh.has_table][0].table
rows = [
    ('', '', ''),
    ('Krim — KrimOS',
     'Pre-execution policy gate · whole lifecycle on one attributed ledger · deploys in-perimeter',
     'Consumption-based'),
    ('Core banking and loan-origination suites',
     'System of record and workflow depth; AI arrives as an add-on module, not the runtime',
     'Typically licence + implementation'),
    ('Outsourced operations and collections agencies',
     'Scale comes from headcount; compliance rests on training and sampled QA after the fact',
     'Typically per-seat or per-account'),
]
for ri, vals in enumerate(rows):
    tbl.rows[ri].height = Inches(0.30)
    for ci, v in enumerate(vals):
        cell = tbl.cell(ri, ci)
        # tight margins + 9pt keep every row to a single line, so the table
        # cannot grow down into the ROI cards below it
        cell.margin_top = cell.margin_bottom = Inches(0.02)
        para = cell.text_frame.paragraphs[0]
        if para.runs:
            para.runs[0].text = v
            for r in para.runs[1:]:
                r.text = ''
            for r in para.runs:
                r.font.size = Pt(9)
set_text(s['Google Shape;122;p5'], '30–50%')
set_text(s['Google Shape;123;p5'], 'Lower assisted handling cost (modelled)')
set_text(s['Google Shape;125;p5'], 'No capex')
set_text(s['Google Shape;126;p5'], 'Consumption-priced; nothing to pay back')
set_text(s['Google Shape;128;p5'], '5–10×')
set_text(s['Google Shape;129;p5'], 'Document throughput per analyst (modelled)')
foot = s['Google Shape;130;p5']
foot.height = Inches(0.5)
set_text(foot,
         'Modelled ranges, to be benchmarked against each customer’s own 30-day baseline during proof of '
         'value — ranges, not commitments, and not audited customer results.  ·  TAM: global lending '
         'operations — outsourced collections $34.8 Bn (MarkWide, 2026) + lending software $14.5 Bn '
         '(Business Research Insights, 2026); externalised spend only, excluding in-house headcount.  ·  '
         'SAM: India BFSI business-process services $4.7 Bn (derived from IMARC 2024 base at its stated 6.7% CAGR).')
for para in foot.text_frame.paragraphs:
    for r in para.runs:
        r.font.size = Pt(9)

# ---------------------------------------------------------------- SLIDE 6
s = shapes(S[5])
set_text(s['Google Shape;143;p6'], 'A regulated NBFC-MFI  —  in contracting')
set_text(s['Google Shape;144;p6'],
         'Terms substantially agreed; contract in final negotiation. Scope: ~50,000 accounts a month '
         'of collections outreach, ~50 concurrent voice channels, measured against the lender’s own '
         '30-day baseline.')
set_text(s['Google Shape;146;p6'], 'Design-partner cohort  ·  next two quarters')
set_text(s['Google Shape;147;p6'],
         'Target: a minimum of five design partners over the next two quarters, spanning the full '
         'lending lifecycle and back-office operations, not collections alone. One is in contracting '
         'today.')
set_text(s['Google Shape;149;p6'], 'Advisory board')
set_text(s['Google Shape;150;p6'],
         'Deepak Maheshwari, fmr CFO, SBI Cards  ·  Sanjay Thakur, EVP, Kotak Mahindra Bank  ·  '
         'Rudra Mishra, fmr DGM, ICICI Bank  ·  R. Shyam Shyamsunder, fmr MD Investments, Temasek')
set_text(s['Google Shape;152;p6'], 'Recognition and programmes')
set_text(s['Google Shape;153;p6'],
         'NVIDIA Inception  ·  DPIIT Startup India  ·  STPI-incubated. Programme memberships and '
         'recognitions — not customers, investors or endorsements.')
set_text(s['Google Shape;154;p6'],
         'No paid deployments yet. First contract in final negotiation.')

# ---------------------------------------------------------------- SLIDE 7
s = shapes(S[6])
set_text(s['Google Shape;165;p7'], 'Krim SSI Labs Private Limited  ·  Vishwa Nath Jha, Founder & CEO')
set_text(s['Google Shape;166;p7'], 'sales@krim.ai  ·  krim.ai')
S[6].shapes.add_picture('krim-logo.png', Inches(12.58 - logo_w), Inches(2.15),
                        width=Inches(logo_w), height=Inches(logo_h))

P.save('Krim_IMC2026_Pitch_Deck.pptx')
print('saved Krim_IMC2026_Pitch_Deck.pptx')
