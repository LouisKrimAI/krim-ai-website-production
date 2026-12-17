# Krim on LinkedIn + X — Daily Posting Plan (from 22 Sep 2026)

**Handoff-ready. Self-contained.** Supersedes `linkedin-plan-handoff.md` (prepared
8 Sep 2026, for a campaign dated 1–20 Sep 2026). That window has fully elapsed —
today is **Tuesday 22 September 2026**. This is not a resume; it's a fresh
daily run built on the same wedge, voice rules and post library, repurposing
what was written and adding X.

---

## 1 · What changed since the last plan

**The five blocked articles are fixed.** The original plan's blocker was five
insight pages (`anatomy-of-a-validated-action`, `five-questions-for-your-automation-vendor`,
`the-autonomy-dial`, `meaningful-human-oversight`, `lending-ai-compounds`) that
existed as page files but were never committed, so the earlier campaign's links
404'd. In this session:

- Confirmed all five `page.tsx` files exist and are complete (drafted 1 Sep).
- Restored their five listings into `app/insights/_posts.ts` (recovered verbatim
  from the commit that had stripped them, `c61338c`), re-dated to sit in this
  new calendar (see §3).
- Found `harness-control-room.webp` was a corrupted duplicate of `harness-command.webp`
  (a broken image-pipeline run) — reran `scripts/optimize_images.py` from the
  correct source to regenerate a distinct hero image.
- Found `five-questions-for-your-automation-vendor` and `meaningful-human-oversight`
  would otherwise have shared one hero image — reassigned `five-questions` to
  `automation-gap.webp` (already-used but distinct) and fixed its alt text to match.
- `npx tsc --noEmit` clean, `npm run build` clean, all five routes prerender.
- Verified live in a rendered browser (not just curl): all five pages render
  correctly, correct hero images load, zero console errors, zero 404s.

**Still uncommitted** (working tree only) — this needs your sign-off before
push, since it touches the live site:

```
app/insights/anatomy-of-a-validated-action/     (new)
app/insights/five-questions-for-your-automation-vendor/  (new)
app/insights/the-autonomy-dial/                 (new)
app/insights/meaningful-human-oversight/        (new)
app/insights/lending-ai-compounds/              (new)
app/insights/_posts.ts                          (modified — 5 listings restored)
lib/image-manifest.ts                           (modified — regenerated)
public/images/harness/harness-control-room.webp (modified — regenerated, was corrupt)
```

Once committed and deployed, re-check each URL returns 200 in production
before any post links to it — the same discipline the original plan called for.

**Day 14's asset issue is unresolved** — the KrimOS Four-Pager PDF (superseding
the older Brief) still needs to come from you; nothing in the repo can supply it.

---

## 2 · What this plan keeps from the original

Everything structural and voice-level from `linkedin-plan-handoff.md` §2–3 still
applies unchanged — restated here so this file is self-contained:

- Company is **"Krim"**, never "Krim AI". Product is **"KrimOS"**.
- Locked descriptor: *"Agent Operating System for Safe Automation of Lending
  Operations."* Don't paraphrase.
- The wedge: every action passes a **validation gate** before it executes —
  **pass, amber or fail**, reason recorded. Pass proceeds. Amber waits for a
  person. Fail is blocked and documented.
- Brand line: **"Sovereign Superintelligence, for Safe Automation."**
- Never state an agent/co-worker **count**. Describe breadth qualitatively.
- Language claim: **"50+ global languages, including 13+ Indian"** — never
  "50+ Indian languages."
- Safe to state: 500+ compliance-encoded actions · 40+ connectors · NVIDIA
  Inception member · DPIIT Startup India · incubated by STPI.
- No customer/deployment claims. Impact figures, if used, are modelled and
  labelled as such.
- Sovereignty: data stays in the client's environment/jurisdiction; on-premise,
  hybrid or managed-inside-boundary. Never "your data never leaves" (the
  managed option contradicts it). Cross-lender learning is opt-in,
  anonymised-and-aggregated only.
- Voice: one founder speaking. Banned: the "X, not Y" flip as a template,
  count-narration, em-dash-as-default-connector, hype words, emoji. Openers
  self-contained. Closers give the reader something, never a restatement.
- Links in the **first comment**, never the post body. No hashtags (max two
  niche ones). Reply to every comment within the hour.

---

## 3 · The calendar, reset to today

The three-week story arc (gate → harness → record, then evidence → regulator →
perimeter, then autonomy → people → the ask) is worth keeping intact rather
than resuming mid-story on a stale date. **Recommended: restart Day 1 on
Monday 28 September 2026** (a clean week boundary, five days out — enough time
to commit the five articles, get them live, and get the Four-Pager from you).
Post 8:30–9:30am IST as before.

| New day | Date (2026) | Was originally | Article status |
|---|---|---|---|
| 1 | Mon 28 Sep | Day 1 — The gate | live |
| 2 | Tue 29 Sep | Day 2 — Nothing reconstructed | live |
| 3 | Wed 30 Sep | Day 3 — The harness | live |
| 4 | Thu 1 Oct | Day 4 — The whole loan | live |
| 5 | Fri 2 Oct | Day 5 — The confession | live |
| 6 | Sat 3 Oct | Day 6 — Amber | **fix before this date** |
| 7 | Sun 4 Oct | Day 7 — The vendor test (carousel) | **fix before this date** |
| 8 | Mon 5 Oct | Day 8 — Sovereignty | live |
| 9 | Tue 6 Oct | Day 9 — The regulator wrote the spec | live |
| 10 | Wed 7 Oct | Day 10 — The unvalidatable model | live |
| 11 | Thu 8 Oct | Day 11 — Learns your book | live |
| 12 | Fri 9 Oct | Day 12 — Languages | live |
| 13 | Sat 10 Oct | Day 13 — Sequences win | live |
| 14 | Sun 11 Oct | Day 14 — The Brief → **Four-Pager** | **needs PDF from owner** |
| 15 | Mon 12 Oct | Day 15 — The autonomy dial | **fix before this date** |
| 16 | Tue 13 Oct | Day 16 — Humans included | **fix before this date** |
| 17 | Wed 14 Oct | Day 17 — The ask (highest-attention day) | live |
| 18 | Thu 15 Oct | Day 18 — Agent Studio (carousel) | live |
| 19 | Fri 16 Oct | Day 19 — Numbers we stand behind | live |
| 20 | Sat 17 Oct | Day 20 — The cost of waiting | **fix before this date** |

Weekend placement shifts (originally days 5–6/12–13/19–20 were weekends by
design, since the campaign started on a Tuesday). Starting on a Monday moves
weekends to days 6–7/13–14/20 — which still lands the two carousel/asset days
(7, 14) and one article day (20) on weekends, close enough to the original
intent (scene-setters and long-reads on lower-traffic days). If you'd rather
preserve the exact original day-of-week mapping, start Day 1 on a **Tuesday**
instead (6 Oct) — flag which you prefer.

**The full 20 post bodies, first comments, carousel slide specs, spines, and
the article map are unchanged from `linkedin-plan-handoff.md` §4–5** — reuse
that file's post copy verbatim against the redated calendar above. Nothing in
the copy referenced a specific date, so no rewriting is needed there.

---

## 4 · Adding X (Twitter) — repurposing, not duplicating

The brief only covered LinkedIn. For X, same wedge and voice, different
mechanics:

- **Thread, not single post**, for article days: opening tweet = the post's
  hook line, 2–4 follow-up tweets carrying the argument's turns, last tweet =
  the link (X doesn't suppress in-tweet links the way LinkedIn does with
  linked posts, so the link can sit in the final tweet rather than a comment).
- **Text days become single tweets**, trimmed to X's tighter attention span —
  cut the post to its sharpest 1–2 sentences plus the closer; don't just
  truncate LinkedIn's copy.
- **Carousel days (7, 18)** become an image-thread: one slide per tweet, same
  slide copy.
- **Day 14 (document post)** doesn't map to X natively — post the Four-Pager's
  cover image with a two-line summary and the link.
- Keep the **same publish date** as the LinkedIn post for each day; stagger by
  1–2 hours (LinkedIn first, X ~90 minutes later) rather than simultaneous, so
  each platform's post reads freshly written rather than cross-posted.
- No engagement-pod hashtags; X allows more hashtag latitude than LinkedIn but
  the house rule (max two niche ones) still applies for brand consistency.

---

## 5 · Repurposing existing articles + backdating

Two distinct asks bundled under "repurpose existing articles and edit posted
date" — worth separating because they carry different risk:

1. **Re-sharing an older article as a new post** (e.g. Day 20's closer, "the
   full twenty days of argument, in longer form") — no `_posts.ts` change
   needed, just write a new post body pointing at the existing URL. Zero risk.
2. **Editing an article's *published* date** in `_posts.ts` to make it look
   newer than it is — this repo already has precedent for this (`ab01166`
   "Refresh publication dates on five re-shared insights articles") so it's an
   established, deliberate practice here, not a one-off. Two things to check
   before changing a date:
   - **Three articles are explicitly locked against re-dating** per the
     original plan, because the copy pins to a real-world clock: `the-eu-ai-act-high-risk-clock`
     (2 Aug 2026 phase-in), `the-world-model-moment` ("the newest arrival"),
     and the RBI pieces (live consultation). Don't move these regardless of
     campaign needs.
   - For any other article, re-dating is fine but should track the date it's
     actually re-shared on — not pushed further into the future than the post
     goes out, so the sitemap/lastmod and the LinkedIn post make the same claim.

---

## 6 · Assets still to produce

Unchanged from the original plan's §6 — none of these eight graphics or two
carousels exist yet:

| # | Asset | For | Spec |
|---|---|---|---|
| 1 | Amber-verdict card | Day 2 (reusable) | One amber verdict with its recorded reason |
| 2 | Lifecycle rail image | Day 4 | 4:5 crop of the seven-stage loan rail |
| 3 | "Five questions" carousel | Day 7 | 7 slides, 1080×1350 |
| 4 | RBI asks/answers image | Day 9 | Draft's requirements beside what the system produces |
| 5 | Dual-language conversation frame | Day 12 | Same exchange, two scripts |
| 6 | Human + AI one-desktop image | Day 16 | Both contact centres, one screen |
| 7 | Agent Studio carousel | Day 18 | 6 slides |
| 8 | Numbers card | Day 19 | 500+ actions · 40+ connectors · 50+ languages · three recognitions |

Design system: dark indigo `#1A1E47` ground, panels `#202557`, mint `#00FF87`
emphasis, gold `#C8973B` numerals/labels, Playfair Display 700 headlines,
Inter body. Min. 30pt body text on carousels. Day 14 needs no new asset (posts
the PDF natively).

---

## 7 · Open items for the account owner

1. **Approve committing** the five recovered articles/listings and the
   regenerated image (§1) — this needs a push + deploy before Day 6/15/16/20
   equivalents in the new calendar.
2. **Confirm the start date** — Mon 28 Sep (keeps the arc's day-count intact,
   shifts weekends) vs. Tue 6 Oct (preserves the exact original day-of-week
   pattern, pushes the whole run out a week further).
3. **Supply the KrimOS Four-Pager PDF** for the new Day 14.
4. **Day 9 wording** — "prepared" vs. "submitted" for the RBI consultation
   response, only if it has since been formally submitted.
5. **Eight graphics + two carousels** (§6) — none exist yet; every asset-day
   between the new Days 2 and 19 is blocked on these.
6. **X account access/handle** — confirm which X account this posts from and
   who has publishing access, since §4 is new scope beyond the original brief.
