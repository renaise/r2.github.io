# renaise.com — design system

Editorial CV. One hand-authored `index.html`. No build step, no framework, no CDN.
This file describes what is actually in the build. If they disagree, the build wins — fix
this file.

## Positioning

One sentence, and it is the whole site:

> Renaise is a brand and product designer in New York, working across culture and venture:
> consumer media, creative tools, and deep tech.

No adjectives of quality. If a line could sit on any designer's site, it does not belong here.

## Type

**Diatype carries the interface**: body, nav, labels, years, the clock. Redaction sets running
copy and the wordmark. There is no mono role.

| Role | Token | Face | File |
|---|---|---|---|
| Interface | `--sans` | Diatype Variable (Dinamo) | `fonts/Cargo-DiatypePlusVariable.woff2` |
| Running copy | `--serif` | Redaction (MCKL, OFL), Times fallback | `fonts/Redaction-Regular.woff2`, `-Bold.woff2` |
| Wordmark | `--display` | Redaction, Times fallback | same files |

**As built (2026-09-28): Redaction is loaded again**, 400 and 700 via `@font-face`, and both
`--serif` and `--display` resolve to it. Newsreader is on disk but referenced by nothing. The
wordmark (`.wmname`, the About block) asks for weight 300, which Redaction does not carry, so
it renders the Regular cut. Running copy sits on the `--prose` ladder
(`clamp(.8rem,.72rem + .22vw,.92rem)`, leading 1.38, `--prose-ink`). The rail's `h1` is the
image mark, not the wordmark. Some CSS comments in `index.html` still describe Times as the
serif and Diatype as the wordmark; the tokens are what ships.

History: The wordmark ran in Times until 2026-08-26, when it moved
to Newsreader at **weight 300** with `letter-spacing:-.042em`. Times ships Regular and Bold
only, so a lighter wordmark was impossible in it: `font-weight` had nowhere to go. Newsreader
carries 200–800 and was already sitting in `fonts/`, referenced by nothing.

The two hand-kerned pairs on the wordmark (`.k-re`, `.k-ai`) are now **zero**. They were
tuned against Times; Newsreader carries its own kern tables and the hand values fought it.

Diatype's default figures are **proportional** (ten distinct advances), so anything showing
numbers that change in place needs `font-variant-numeric:tabular-nums` or it jitters. The
clock and the CV years set it. This is the constraint the old mono role used to absorb.

Sizes: body `.72rem` · micro-labels `.62rem` caps · statement
`clamp(.94rem,.86rem + .3vw,1.08rem)`/1.42 · wordmark `clamp(3.6rem,12vw,11rem)` (2.4rem under
900px) · clock `.62rem` · **rail links `1.44rem`** (doubled 2026-08-26, two columns, the trailing
arrow held in flow at `opacity:0` and revealed on hover so nothing reflows under the pointer).

## Color

One ink, a ladder of alphas, flat page. **No brand hue exists.** A fourth color means a
hierarchy problem. **Dark is the default** (2026-09-28 build); light is a choice the reader
makes.

| Token | Dark (default) | Light |
|---|---|---|
| `--ink` | `#b0b0b0` | `#4a4a4a` |
| `--sw2` body, nav, values | ink α .96 | `rgb(76,76,76)` α .98 |
| `--sw3` | ink α .86 | α .97 |
| `--sw4` labels, clock, wordmark | ink α .80 | α .86 |
| `--sw5` | ink α .74 | α .82 |
| `--prose-ink` running copy | ink α .92 | `rgb(70,70,70)` α .94 |
| `--line` every rule | ink α .42 | `rgb(92,92,92)` α .42 |
| `--line-soft` CV sub-rules | α .18 | α .18 |
| `--accent` | `#ffffff` | `#2e2e2e` |
| `--bg1` | `#161718` | `#e9e9e9` |
| `--tile` | `#101010` | `#101010`, **dark in both** |
| `--chip` / `--chip-ink` | `#0e0e0f` / white α .92 | `#f6f6f6` / `#1a1a1a` |

The dark ground carries one point of blue over red (22/23/24), a hair cooler than neutral
without reading as navy. The `--sw` values and ratios in the ladder below were measured on the
earlier `#5c5c5c` / `#ebebeb` tokens and are kept as history; re-measure before citing them.

Accent is hover and outlines only — **never fill an area with it.** `--tile` backs the
project plates, whose covers are composed for a dark ground, so it does not invert.

**Cards carry no description** (Renaise 2026-09-25). Name, year, title and role say enough at
index distance; the hook sentence lives in the case-study panel (`cs-data.hook`). The
`--card-body` / `--card-body-rest` tokens and the hover-reveal ladder went with it.

**No sort control.** The grid is a curatorial sequence and is not re-sortable; years run out of
order on purpose. Don't add a Newest toggle back.

**The alpha ladder, measured 2026-09-10.** Every text role on the index, against its own ground:

| role | alpha | dark | light |
|---|---|---|---|
| card name | 1.00 | 8.28:1 | 7.30:1 |
| card title | .96 | 7.73:1 | 6.75:1 |
| rail statement, CV body | .92 | 7.20:1 | 6.64:1 |
| card role, clock | .80 | 5.70:1 | 5.02:1 |
| card year | .74 | 5.06:1 | 4.59:1 |

Light mode has no headroom: body sits at 4.54:1 against a 4.5 floor. A lighter page or
lighter type drops it below AA. The only way to lift the scale is to darken `--ink`.
`--sw4` (2.36:1) is knowingly sub-AA — recessive by design, the h1 included.

Theme resolves in a `<head>` script before first paint and always writes an explicit
`data-theme`, so the switch knob can never disagree with the page. A stored `theme` in
localStorage wins; otherwise the page is **dark**. The OS preference is never read: there is
no `prefers-color-scheme` branch in the CSS. Without JS the switch is hidden and the page
stays dark.

## Layout

- Sticky rail, `--rail` (280px), `100vh`: image mark (the `h1`) → statement → **search** →
  filters → **newsfeed** → links, with the clock and switch pinned bottom. The marquee and donate link are
  no longer in the markup (only stale CSS comments mention them). Rail children sit on a
  `1.25rem` gap (was `1.9rem`). One gutter, `--gut` (1.4rem), frames rail and grid.
- **Search** carries a hand-built concept map alongside the card text, and **every card needs an
  entry in it.** `biota` was added after the map was written and had none, so it was reachable
  only by words already visible on it: ios, android, consumer, currency, video and image all
  missed. Adding a card means adding its concepts.
- **Search** filters the work grid and nothing else on the page. It reports a count, offers a
  clear control, answers Escape, and renders "Nothing matches that." at zero results, because
  a grid that silently empties reads as broken. Matches are wrapped in `<mark>`, which is
  accent **ink only** — never a fill. Hidden without JS.
- **Rules meet the rail.** Every horizontal divider used to stop at x=302.4 while the rail's
  vertical rule sat at x=280, one gutter short. `.card` and `.cv .sec` now reach back over the
  gutter with a negative margin and put the content back with matching padding; `.side .foot`
  does the same rightward. Reset at the mobile breakpoint, where the rail has no vertical rule.
- Case study pages (`/work/<slug>/`) carry a breadcrumb: Renaise / Work / <name>, separator
  generated in CSS so it never trails the last item.
- Main column `max-width:1040px`. First card `padding-top:1.5rem` to sit level with the mark.
- Work index is a **3-up grid** (`gap:var(--row-gap) 1.6rem`, `--row-gap` 3.2rem), stepping
  to two columns at 1240px and one under 900px (`gap:2.6rem`).
- Project rows `1fr 3fr`. Plates locked to `aspect-ratio:16/9`, `border-radius:4px`.
- Rail unpins to a stacked header under 900px.
- **Signals (2026-11-11).** `.feed` in the rail is the data visualization only: two ink-only text
  tabs, Artifacts (the Moshpit view) first and the default, then Field (the Fielder view), renamed 2026-11-17, over the vector clusters. No label and no
  caption (removed 2026-11-11 at Renaise's request). **Moshpit (2026-11-13)** is no longer a recording of
  the app: it is rendered from Renaise's own work, 312 images (every still in `stage/` plus frames
  from each cover/plate video), embedded with Moshpit's own CLIP worker and placed by a 3D UMAP. They
  ease from a scatter into clusters, hold, and ease back while the map turns one full revolution, so
  the 34s loop has no seam and no jumps. It is drawn with real alpha (no black key), so dark UI
  screenshots stay whole. Renderer: scratchpad `render.py`, nothing in Moshpit's repo changed.
  Each cluster carries a label (2026-11-13, so the viewer knows what they are looking at): the one or
  two projects it mostly holds and its image count, Helvetica Neue Medium in a dark pill so it reads
  on both themes. Labels turn with the map, fade in as the clusters settle, and a label that would
  collide with a nearer one fades out.
  Fielder is still the app recording below. The clusters have no background and are recorded at 2x: the live
  app at a 1000px viewport (2000px canvas; field.js's `this.w > 640` label check patched out in the
  recorder so no labels draw), cropped to the settled map so the clusters fill the frame, ~34s loop at 860px/24fps, UI hidden, stepped one frame at a time on a manual clock,
  cropped to the clusters, played forward then reversed at 0.8x, with the black keyed out into transparent video, `clusters.webm` (VP9 alpha) for Chrome + Firefox and
  `clusters-alpha.mov` (HEVC alpha) for Safari, which plays WebM but drops the alpha; a UA test picks
  one. `clusters.png` is the transparent poster. The video fills the frame (`cover`), and the frame
  (110 to 440px tall, full bleed) links to the app. Arrow keys move between tabs; the last view is
  remembered per browser. Phones: the frame at 16:10, full width.

**Every rule on the page is a 1px dotted border on `--line`.** Zero solid borders, zero
box-shadows. Straight rules and curves alike — the switch track, the plate hover outline and
the page dividers all render with the same UA dot algorithm, which is what makes them read as
one family.

Corrected 2026-08-31: this section used to describe a repeating radial-gradient painted from
a `--rule` token, chosen so the dot pitch could be spaced to 7px. **No such token exists and
`index.html` contains zero `radial-gradient`.** The build has always used dotted borders on
`--line`; the pitch is the browser's and cannot be spaced. That is the trade.

## The plate

**Every cover is framed the same way (2026-12-19): whole, set in 10% (6% on phones) on a blurred
copy of itself.** There are no full-bleed cards. The plate is the card's own poster (`--poster`),
scaled 1.25 and blurred 34px at 1.15 saturation, so its hues are the creative's own. Computed
gradients were tried the same day and rejected: do not pick or invent plate colors.
`scripts/build-grounds.py` and the `stage/<slug>/ground.jpg` files are unused leftovers of that.

Most are a video recorded or cut to close its own loop; `biota` is the only still left, so check
the element before assuming a card has a video to drive. `lighthouse` was re-derived from
`lighthousehq.com` on 2026-09-11 and its still had gone stale the same way the Artifact Index's
had: the site now leads "Business Immigration for Frontier Talent", not "Land Talent Land
Somewhere". `artifice-brand` became a video on
2026-09-11, from a 4K render of the marks turning.

**Its trim point is 2.9s, not the 1.5s asked for, and the reason is the loop.** A rendering
artifact sits between the marks for the first ~0.9s, so any cut past that clears it. But the
source is a 6s cycle that returns to its own first frame, so cutting the front breaks the wrap:
at 1.5s the seam measures 8.13 of 255, worse than the 4.74 of the untrimmed clip. The marks are
six-fold symmetric, so the half-rotation at 2.9s returns them to an identical pose and the seam
falls to **1.07**. The trade is length: 3.10s of animation instead of 4.50s. Durations are no
longer all 5.000s: FLORA's is 14.4s.

`the-artifact-index`'s cover was re-recorded on 2026-09-10 off the live
`index.artificenyc.org`. The old clip opened mid-scroll with the intro paragraph sitting over
the masthead, and its copy was two revisions stale — the site now says the Index "documents how
experimental work gets made," not "is the record of work made." Recorded at 1280x720, 150 frames
at 30fps, held at the top, eased down 560px and back, held again: 5.000s that starts and ends on
the same frame (seam diff 0.09 of 255) and whose every frame is a settled composition. The
poster is frame 0. **A cover cut from a live site carries that site's copy; re-shoot it when the
copy moves.**

Every work card moves (2026-09-28). BIOTA was the one still; its cover is now the same composition
with the Symbiota fish playing inside the feed card, the card's UI
(pill, caption, Remix/Share, side icons) re-laid on top: 1920x1080, 4.6s, poster is frame 0.
Covers autoplay on screen at every viewport size, phones included; only reduced motion holds them
on the poster.

FLORA's cover changed on 2026-09-10 from Flora's marketing site to the product's own home
screen. It went still for an hour and is a video again, cut from `floragif01.gif` — the same
1296x720 source as the still, frame 0 identical — so the thumbnail moves. 25MB of GIF is 1.4MB
of h264. First and last frames both sit dark (luma 19 and 14), so it closes its own loop. The
contained
treatment and its frost remain in the CSS for any future non-16:9 asset, but nothing uses
them. Check source dimensions before assuming a cover should be contained.

`data-smooth` opts a video into `smoothLoop`, which clones it and crossfades the loop seam.
**No card uses it any more.** It existed to hide hard cuts and white re-buffer frames in
covers that could not close their own loops; on a seamless clip it adds an unnecessary jump
to the clip midpoint and plays the whole thing at 0.7x. The function stays for assets that
need it.

## Motion

One curve: `cubic-bezier(.2,.7,.2,1)`. Entrances only — things arrive and stay; nothing is
scroll-linked. The statement settles up on load, carrying its dotted rule with it. Project
entries ease in once, then unobserve. Plates fade a dotted outline on hover — the outline is
present but `transparent` at rest, because `outline-style` none→dotted is discrete and would
otherwise pop.

The marquee ran `110s` (was `64s`). It is no longer in the rail as of the 2026-09-28 build.

Exactly one living element: **a clock that serves no function.** It is proof the page is
running. One dynamic element is charisma; three is a dashboard.

Every animation has a `prefers-reduced-motion` escape.

## Content

Order and copy come from the Seance CMS store (D1 kv `renaise_cms`, served at
`seance.pages.dev/api/renaise-cms`, CORS-scoped to renaise.com). A runtime script reorders
the DOM to match. The authored HTML is the fallback when that fetch fails and **must be kept
in CMS order** — so the script's "already correct" early-return fires and nothing reshuffles
on load. Slugs are immutable (citations + provenance).

Authored order as of 2026-08-31: idler · artifactory · soot · the-artifact-index · osmosis ·
industrial-lighting · lighthouse · depictions-of-original-sin · artifice-brand ·
studio-artifice. Ten cards. `flora` and `sensitive-subjects` are not on the site.

**`biota` was added last on 2026-09-10 and the store does not carry it.** The reorder script
only applies an order that accounts for every card on the page, so with twelve cards and eleven
rows in the store the guard fires and the **authored order now stands permanently**. That is the
intended fail-safe and it puts BIOTA last, which is where it belongs, but the CMS has stopped
driving order until a `biota` row exists. Add one to hand control back.

The rail's filter counts are authored, not derived: `All 12 · URL 11 · IRL 1`. A thirteenth card
means editing them by hand.

The CMS carries `problem`, `solution`, `impact`, and `process` for every project. The card
renders **only `hook`**. The card is still a hook rather than a summary, but the withholding
no longer routes offsite: **case studies live here now**, at `/work/<slug>/`, per Renaise
2026-08-25 and the model in `CMS.md`. SOOT is the first.

**Marks are lockups, except one.** Every `.cl` mark is a horizontal lockup with the name drawn
into it, which is why `.c0 .nmw:has(.cl) b` hides the set name as redundant. Codex Foundry has
no such file: every asset on disk is a square glyph or a portrait stack whose wordmark would
render about four pixels tall at `1.02em`. So ARTIFACTORY's row carries the glyph *beside* the
name, and `.glyph` on the wrapper opts that one row out of the hide. If a horizontal Codex
lockup is ever drawn, drop the class and the row rejoins the rule.

**Marks share one length** (2026-11-18). Every lockup is `6em` wide and its height is
`6em / --r`, so the marks end on one vertical: SOOT (3.9:1) stands about 18px tall, Maestro
(8.4:1) about 8px. The `.nmw` wrapper stays `1.02em` and the mark overflows it, so rows keep
their height. `.glyph` rows keep the old fixed-height rule.

**Every card opens the case study panel** (2026-09-10). A click transitions the case study in
from the right, and it takes **the right pane entirely**: `left:var(--rail)` to `right:0`, full
height, butted against the rail's own vertical rule. The rail stays; the work grid does not.
It took two corrections the same day — it shipped as a 720px drawer over the grid, went
full-bleed over the rail as well, and landed here. A drawer is a floating card on a grey page;
covering the rail loses the frame. **The seam carries one rule, the rail's own `border-right`.**
The panel drew a second dotted rule a pixel away from it, which read as a double divider. Below 900px the rail unpins into a stacked header and has no
column to sit beside, so the panel takes the width.

Inside, the header and body sit on the index's own 1040px measure, taken off the **pane** and not
the viewport, so the case study is that column arriving in a different frame.

**Every block in the case study splits label-left, content-right** (2026-09-10), on
`--cs-col` — `minmax(120px,22%)`, the same measure `.cv .sec` already uses, so the panel and the
CV break at the same place rather than each inventing an edge. The dotted rule runs across the
top of the block, not under the label alone. One token drives all of it: prose, swatches, the
ramp, the atoms, the type table and the plate captions all start on the same x. Verified at 1440,
1100 and 390 across all twelve panels — one distinct left edge, every time.

Plates keep the full measure and their captions join the prose column, so every line of running
copy in the panel starts on the same edge as every other.

**Hierarchy inside a case study** (2026-11-05): title, claim, ledger, plate, then Overview (the
hook), Problem, Process, Solution, Impact. Captions are the interface face at .72rem in `--sw5`,
left on the prose column: a step under the prose, never the prose's serif and size, or they read
as more body copy. Paragraphs in a section are spaced by `--cs-gap-row` alone; a margin on top of
the row gap doubles it and one section reads as two. Under 900px the rail unpins and the
whole thing collapses to one column: a 120px gutter is a quarter of a phone.

**The ledger is on the same template**: `var(--cs-col) 1fr 1fr`, so ROLE lands on the label
column and YEAR lands on the prose column. It was three equal columns and started at a different
x from everything under it.

**The case study fills the pane, gutter to gutter.** It ran inside the index's 1040 measure until
2026-09-10, which left most of the pane empty to the right of copy whose rules already spanned the
width, and the prose was capped at `62ch` inside that. Both caps are gone. **The consequence is a
long measure: 114 characters a line at 1440, 144 at 1728**, against the 45–75 that reads
comfortably. That is the trade for end to end; a `max-width` around `90ch` would still fill at
1440 and stop the very wide screens, if the measure ever wins over the fill.

Every neutral step carries its hex as well as its number, as the Grayscale section does. Twelve
across needs about 50px a cell, so under 1200px the strip wraps to two bands of six rather than
truncating four of the values it exists to publish. The seven accents sit in one row.

Superseded: the accent swatches were a fixed four across, not `auto-fill`. Seven never divides evenly, and in
the narrower column auto-fill landed on 6+1, which reads as an accident where 4+3 reads as a
decision. Nothing navigates
and nothing on the index moves. It replaces the eight cards that routed to
`studioartifice.com/work/<slug>/`.

**What is revealed is the full case study.** There is no fuller one to page through to, so the
footer never offers one: no "Full case study" link to a `/work/<slug>/` page and no
`studioartifice.com/work/<slug>/` link handing back the offsite trip the panel exists to remove.
The footer carries the live surface and the guidelines, and nothing else — for six of the eleven
it carries nothing, and renders no rule.

**Grid tokens** (swept 2026-09-10). `--cs-col` and `--cs-gap` (composed from `--cs-gap-row` and
`--cs-gap-col`) are the whole two-column split, and `.cv .sec` reads them too — it had its own
copy of `minmax(120px,22%)`, which is how two definitions of one column drift apart. The CV and
the case study now measure identical: both break at 302 and 583 at 1440.

**Every specimen row has one anatomy** (2026-09-11): a specimen block at a fixed 3.4rem, a name,
and a value in the small uppercase style. Accents, the neutral ramp, the Matter units and the
faces were four different shapes at four different heights — chips around 60px against atoms at
230 — which read as four ideas stacked rather than one spec sheet. A face has no chip of its own,
so its specimen is the letterform.

**Specimen rows count their own children.** `.cs-sw`, `.cs-units` and `.cs-pairs` share one
idiom, `repeat(var(--n),1fr)`, with `--n` set by the renderer. The swatch grid had been pinned at
seven for Idler's seven accents, so Artifice's four rendered as four narrow cells with three empty
ones trailing — 107px where 198px was available. Below 1200px they stop counting and start
fitting, at `minmax(130px,1fr)`; units take three columns there, because six divides by three and
auto-fit was leaving an orphan.

`--rail` (280px) is read by the rail and by the panel that meets it. Two hardcoded 280s drift the
first time one of them moves.

**The way out is the breadcrumb**, not a Close control (2026-09-10):
`Renaise / <URL|IRL> / <Name>`, separator generated, the current item not a link. The middle item
names the project's own `data-cat` rather than the section, and clicking it closes the panel and
filters the grid to that kind — the same control the rail offers, so the crumb can never disagree
with what it hands you. Renaise closes to the top of the index. Escape still closes.

**The panel's URL is a path, not a hash**: `renaise.com/idler`, not `#case=idler`. GitHub Pages
cannot rewrite, so `404.html` forwards the path as `?p=` and the index puts the clean URL back
with `replaceState` before first paint. It forwards whatever it is given and the index decides
whether the path names a project, so **adding a card needs no new file there**. A path is only a
slug if the store knows it; `/work/soot/`, `/services.html` and `/lettucecap/` are real files and
never reach the forwarder. Links shared as `#case=` still open and quietly upgrade themselves to
the path.

**Motion: a translation, not a push.** It travelled its own width across the grid, which is a
shove — an opaque block crossing 1160px while the thing underneath sits still. The two states
cross instead. The grid steps `--cs-slide` (28px) left and dissolves out; the case study arrives
from 28px right and dissolves in. **The rail never moves**, so the frame holds while its contents
change. The distance is small on purpose: a translation is legible at 28px, and anything further
starts reading as travel again.

Both opacities run the same window on `linear`, so they always sum to about one — measured at
1.00 across every sampled frame. Staggering them (grid out fast, panel in delayed) left the pane
empty for ~140ms, which reads as a blink; overlapping them at full strength puts two live layers
on screen at once. A symmetric cross-dissolve is the only version with neither. Transform keeps
the site's one curve; only opacity is `linear`, because a cross-dissolve on an eased curve dips.

`--cs-dur` is `.42s`. The body no longer carries its own delayed settle: at 28px the panel is not
travelling far enough for the content to arrive ahead of its frame.

Three defects fixed the same day, all of them things that only show up in motion:

- **One `requestAnimationFrame` is not enough** to guarantee the pre-transition style was
  committed. When it wasn't, the panel snapped straight to its end value with no animation.
  Forced reflow plus a double rAF.
- **`inert` and focus were released the instant close began**, so the index scrolled back under
  a panel still on screen. Both now happen at the end, and every `focus()` passes
  `preventScroll`.
- **The close duration was a second copy of the CSS number.** `transitionend` on the panel's
  `transform` is the truth now, with `--cs-dur` read out of the computed style as the guard for
  the case where no transition fires. A duration written twice is a duration that drifts.

Reopening inside the close cancels both the pending hide and its listener; without that the
stale timeout fires over the panel that just arrived and leaves `cs-open` on a `display:none`
element.

The hrefs stay on the anchors, so the panel is an enhancement: no JS, a middle-click, or any
modified click still goes where the card always went. State is a `#case=<slug>` hash, so a
panel is shareable, Back closes it, and a shared link opens straight into it. `.app` goes
`inert` while it is open — `aria-modal` is a claim, `inert` is the enforcement.

**A project may carry a `plate`** — a larger source used only inside the case study. One file was
serving two jobs at very different sizes: the card thumbnail at roughly 450 CSS px on the grid,
and the case study plate at 1403. Sizing that single file for the plate makes every index visit
pay for it. Where no `plate` is declared the case study lifts the card's media as before, so this
is opt-in per project, not a migration.

**rememe's cover is 2144px (replaced 2026-12-08).** `stage/rememe/cover@2x.webp` (2144×1196) is the card + case plate; `cover.png` is a 1072px copy for the share image and globe tile. The old 643px cap no longer applies.

**The plate needs 2806px on a 2x display and most sources cannot reach it.** Measured 2026-09-10:
`idler` was 960 and `the-artifact-index` 1280, both re-recorded from their live sites at 2560;
`biota` went 1440 to 1920 and FLORA's brand film 1440 to 1920, both re-encoded from originals that
were always 1920. The remaining eight sit at 1280–1600 because that is what their source files
are. `flora`'s cover is the tightest case: it is cut from a 1296-wide GIF and the 1440 on disk is
already an upscale — `floraaidemov0.mp4` holds the same screen at 3800x2160 but without the
ambient glow the designed cover has, so it is a composition change, not a re-encode.

**The three entities sit beside the name** in the About block, where `.wm` was already a flex row
built to hold more than the wordmark: Codex Foundry, Artifice NYC, Studio Artifice, each a mask
filled with the ink at a shared 15px height, each linking to its organisation. This replaces a
marquee that had been removed from the markup while its `.ent` styling stayed behind. The bio
already names the three; the marks save the reader parsing it out of a sentence.

**The case study closes on the live product.** `.cs-end` puts a full-size link to the production
site after the last section, on the prose column, for a reader who has read the whole thing and is
where the ledger's small row is not. Nine of twelve carry it; SOOT, FLORA and Depictions have no
live URL.

**See Live Site** sits in the ledger as its fourth column, in the rail's link register: quiet
text and an arrow that means "this leaves", no filled control. Nine of the twelve carry one, each
URL checked for a 200 rather than assumed. SOOT, FLORA and Depictions have no live URL in the
store, `projects.ts` or the repo, so they carry none rather than one pointing somewhere plausible.
The footer's old `Visit <domain>` row is suppressed where it would duplicate the CTA — one
destination, one control.

A project may carry `shots`: extra plates that render under the prose, each with its own
`ratio` and caption. A 1508/600 diagram cropped into a 16:9 hole loses both its ends, and a
plate with no line under it makes the reader guess what they are looking at. FLORA carries
three — the brand film, the empty canvas, the chained workflow.

A shot whose `src` ends `.mp4` renders as a film. **It does not loop.** The card covers are cut
to close their own loop; FLORA's film runs bright to dark and ends on the lockup, so looping it
flashes on every seam and throws the ending away. It carries no audio track at all, is
`preload="none"` so 3.2MB does not download because a panel opened, and starts on an
IntersectionObserver at .25 when it reaches the viewport — an entrance, like the cards, then
unobserved. Click the plate to run it again.

**The store no longer owns the case study prose** (2026-09-11). Two sources held one string and
which one won depended on timing: deep-link to `/soot` and the panel rendered before the fetch
landed, so the baked copy showed; click the same card ten seconds into a session and the store's
row overwrote it. Every prose rewrite from 2026-09-10 on was being reverted on the second path,
and checking the payload rather than the rendered page hid it.

The store now supplies `name`, `year`, `title`, `role`, `medium`, `status` and the order. The
case study prose (`problem`, `process`, `solution`, `impact`, `hook`) is authored in `#cs-data`
and is authoritative there. **The store's rows for those five fields are stale and should not be
read.** Four sections where the store has the four-part text;
where it does not, the hook is the Overview and that is the whole entry. Nothing is
authored twice and nothing announces the absence.

**One System template for every identity + design system** (Renaise, 2026-12-30). Idler, Studio
Artifice, Osmosis, Lighthouse, Artifice NYC, Maestro, Biota, SOOT and FLORA all draw from
`systemBlock()`. Same groups, same order: **Color** (named chips, then the ramp), **Typefaces**,
**Type hierarchy**, **Primitives**, **Marks**, **Rules**, **Components**, **References**, link.
A group with no documented source is left out, never filled in. Chips sit on six columns (three
on a phone). Each type step is drawn at its real size, with one spec line under it in the fixed
order Face, Weight, Size, Leading, Tracking; on a phone the ladder shrinks together so the
largest step is 11vw. Add a project by adding data to `system`, not markup.

**Faces.** Every sample is drawn in an open-license font served from `fonts/specimen/`, with its
license in `fonts/specimen/licenses/`. Paid brand faces are named, and the tile says what stands in:
Tekio = Hanken Grotesk, PX Grotesk = Space Grotesk, Helvetica Now + Neue Haas = Inter Tight,
Exposure = Newsreader, Diatype Rounded = Varela Round, FT System = Onest, Lab Grotesque Mono = DM Mono,
PP Neue Montreal = Instrument Sans (`STAND` in `systemBlock()`). Don't upload trial or licensed files,
and don't rasterize them: the 205TF trial also bars published pictures.

**Sources.** Idler `id-idler.pages.dev`; Artifice NYC `brand.artificenyc.org`; Studio Artifice
`brand.studioartifice.com`; Maestro `id-maestro.pages.dev`; Biota the app's own tokens; SOOT
colors sampled from the Liquid Metal board, face from soot.com, no published type ladder.

**Two type roles in the System block.** Group heading, `.8rem` Diatype `--sw2`. Spec text,
`.72rem` Diatype, `--sw2` for names and `--sw3` for values (AA in both themes), sentence case, proportional figures.
Compare keeps its own Label and Value roles.

**Idler's system is pulled at runtime, not copied.** `id-idler.pages.dev` serves
`access-control-allow-origin: *`, so the panel fetches the guidelines and reads the values off
the document. The page has a real contract for them: every accent is `button.sw[data-hex]`
carrying its name in `aria-label` and its state in `.role`, every neutral step is
`button.rstep[data-hex]`, every Matter unit is a `.acell` with `.ameans` and `.aname`. Those
three are pulled. Units are accepted only at exactly six, because six and no seventh is the
argument the block makes; any other count means the parse is wrong, not the system.

**The Matter units are the client's art, not a drawing of it.** They were hand-drawn SVG paths
built from the form-and-state pair, and the drawing was wrong in a way that misstated the system:
the hole state is a small circular aperture *inside* the form, and the drawing rendered the form
knocked out of a plate, which is its inverse. The forms are also rounded, not sharp-cornered.
The six PNGs in `stage/idler/atoms/` are id-idler's own `/assets/atoms/` at 392px, used as supplied.
**A brand primitive is fixed art; deriving one from a rule is how you publish a wrong one.**
Each primitive is that mask filled with `#AAADAC` and the guidelines' fractalNoise SVG, clipped to
the silhouette. The triangle mask is at 100% and the others at 81%, the optical correction on
id-idler. The case also carries the official lockups, mark, favicons, Shell emoji, the four Shell
builds at 2080px (two across, never wider than 1040px), the eight motion stills (capped at
263px), and the fifteen references. The Shell turn is a 3432px render of the official cube.
The Vector Orb still is not in the case. It returned in `7a45af1` (21 Nov 2026) after
`998ec4d` (19 Nov 2026) had recorded Vector without it. The card poster is `profile-2560.jpg`.

The neutral ramp carries its `01`–`12` step numbers, as the Grayscale section does. Each number's
colour is chosen from its own swatch by asking which of ink or paper wins on it — a fixed
luminance threshold left the crossover step at 2.3:1, and `mix-blend-mode:difference` went
invisible across six of the twelve. Every step now measures 4.6:1 or better.

The type table's last row carries no bottom rule. It and the footer's top rule sat as two
parallel dotted lines with the section's padding between them, and the footer already closes
the block.

**The type ladder and the two faces are pulled too** (2026-09-10). Left baked twice on the grounds
that a naive parse of grouped tables returns garbage rather than nothing; the contract turned out
to be strict enough to trust. The ladder is split across four `.ttable`s that all carry the same
eight headers, and the faces sit in a fifth with its own. Each is matched on its header row and
rejected whole if it does not match, so a redesign there falls back to the baked block rather than
publishing a mangled one. Preview and Token are dropped from the ladder: one is a specimen glyph,
the other is the variable name, and the panel is showing the scale, not the API.

Every pull is a merge over the baked block, never a replacement, and the result is cached for a
day. A fetch that fails, is blocked, or returns an unrecognised shape leaves the panel exactly
as it renders offline — verified by aborting the request and confirming all four counts hold.
That it is genuinely reading the document rather than its own copy is verified the other way:
serve the real guidelines with one accent and one unit renamed, and both renames appear in the
panel.

The block states no claim about its own accuracy: both systems opened on a line saying the
values were read off the live document rather than transcribed from it, which asserted exactly
the thing the swatches and tables are there to demonstrate, and ran the same
not-X-but-Y shape twice. Cut. Idler's table keeps a Face column because it runs two faces;
Artifice's carried one family five times, so the family is a single **Typeface** spec line and
the column is gone.

**Lighthouse publishes only its greyscale ramp as data.** The ten steps, Ink `#0A0A08` through
Cream `#F0EEE9`, extract cleanly and in sequence from the 2.0 guidelines. The six brand colours
do not: the PDF's text layer lists them out of order against their swatches, and sampling the
page's pixels lands on labels rather than chips. A wrong hex under a client's colour name is
worse than no swatch, so the palette spread ships as artwork and the names stay with it.

**FLORA's is Hieronymous**, named for the Bosch panel that opens its reference board. There is
no published guidelines document to pull from — the system exists as a campaign set and that
board — so the block carries the board and the four names on it and nothing invented around
them: Hieronymus Bosch, Nam June Paik, Iris van Herpen, Gisela Colón.

**The board image spells two of the four wrong** ("Hieronymous Bosch", "Giesela Colon"). The
names in the reference line are the artists' own spellings. A real person's name is not a place
to reproduce a typo, so the two disagree on purpose until the source file is fixed.

The panel's swatch chips carry a dotted `--line` border: `#0E0E0E` on the dark ground is a
chip you cannot otherwise see, and a dotted edge joins the one rule family rather than
introducing a second. There is no `--veil` token any more — nothing shows through a full-bleed
panel, so a scrim behind it was a control that did nothing.

Card fields map `name · year · title · role · medium · hook`, with `status` appended to
medium only when it is not `Live`.

## Voice

Title work by its **commercial outcome**, not its craft — "Enterprise Identity Built to Be
Bought", not "A brand for an immigration startup". No em dashes. `+` over "and". The
wordmark is the first name alone.

## Kill-list

No second hue. No filled accent. No solid rule anywhere; every rule is a 1px dotted border on
`--line`. **Two faces only**: Diatype for the interface, Redaction for prose and the wordmark.
No third. No framework, build step, or CDN. No scroll-linked motion. No adjective that survives
deletion.

Corrected 2026-09-28: this list used to ban dotted borders on straight rules in favor of a
`--rule` token. That token never existed (see Layout), and dotted `--line` is the one rule idiom.

Struck 2026-08-25: *"No case study on this site — route to the studio."* Reversed by
Renaise. Case studies live here now, at `/work/<slug>/`, and as of 2026-09-10 every card
opens one in the panel rather than routing to a studioartifice.com subpage.

## Open

- The trial mono is gone — that path now 404s. Item closed 2026-08-31.
- Unreferenced assets **stay**, by Renaise 2026-08-31. `covers/` (six superseded PNGs, 9.5MB)
  and five unused font files (both Diatype Widths variables, Diatype Italic, Redaction Regular
  + Bold) are committed and served but referenced by nothing. This is a decision, not an
  oversight: do not raise it again or prune them.
- ~~Root `CLAUDE.md` still describes a cream page, Neue Haas Grotesk, and a `#FF2A00` accent.~~
  Closed 2026-09-28: `CLAUDE.md` now points at the tokens as built.
- Several CSS comments in `index.html` (Times as the serif, Diatype wordmark, marquee, donate,
  the old light-mode contrast figures) no longer match the rules under them. Tokens win.

## 2026-09-28 · docs synced to the build

Read against `index.html`'s `:root` tokens, `@font-face` rules, head theme script and CSS.
Corrected here:

- Default theme is dark (`--bg1` `#161718`); light is opt-in (`#e9e9e9`). No OS preference.
- `--ink` `#b0b0b0` dark / `#4a4a4a` light (was `#5c5c5c` / `#a8a8a8`); `--tile` `#101010`;
  `--accent` white dark, `#2e2e2e` light. Token table now lists `--sw2`–`--sw5`, `--line`,
  `--line-soft`, `--prose-ink`, `--chip`.
- Redaction is loaded and sets `--serif` and `--display`; Diatype is `--sans`. Newsreader is
  unreferenced. No Favorit Mono, no Neue Haas, no cream gradient, no `#FF2A00`.
- Work grid is 3-up, 2-up at 1240px, 1-up under 900px (was 2-up).
- Rail: image mark, statement, search, filters, links, clock + switch. Marquee and donate gone.
- System/Compare blocks: two type roles, Label and Value. Guidelines link is the `.cs-cta`
  capsule.
- Kill-list no longer points at a `--rule` token that never existed.

## Artifacts (2026-09-25)

An artifact is one illustration per project, shown on its own: the Osmosis petri
dish, the Idler Shell, the BIOTA fish, the Artifact Index objects. Not palettes or type specs.
Artifacts are their own section between the work grid and the about/CV block (label-left, same row
anatomy as Information / Milestones), not a filter: the rail pills stay All / URL / IRL. Files live
in `/stage/<slug>/art/` (WebP for stills, 720p-or-smaller h264 with a .jpg poster for motion);
the `LIST` in the Artifacts script sets name, fit and ground per piece. Video plays only on
screen and never under reduced motion. A tile opens its project's case study.
Other artists' works shown in Artifice programs (e.g. The Garden series) are not artifacts here.

- **Logotype (2026-11-11).** The rail brand is Renaise's scanned "R" signature (`assets/signature.svg`, traced with potrace from Dope_Ass_Signature 3.png so it stays crisp at any size; retraced 2026-12-06 with the dry-ink tail bridged, so the stroke after the R reads as one line, not dashes), inlined as SVG filled with `--ink` so it works in both themes, 56px tall. **Written on (2026-12-19):** on load, hover and keyboard focus, 33 masks follow the pen path in order (entry tick, lower loop, big loop, small loop, tail, dots) over about 2.8s, slower in the turns; on hover the old ink lifts .42s ahead of the pen, so only a short gap travels along the line and the mark is never blank (no faint copy underneath); at rest there is no mask, and reduced motion shows it finished. The signature lives in the rail only; the About wordmark stays the word "Renaise" in type (Renaise, 2026-11-11: "its renaise or my signature"). Never use RENAISESIGNATURE.png (the "Renaise Kim" script): Renaise calls it her fake signature. It replaced the round icon-192 pair, which still serves as the favicon. **Signals gradient blur:** `.sig::before/::after` blur the clusters with `backdrop-filter` (12px), masked to fade over the top and bottom 32% of the frame.

- **Lighthouse cover + plate (2026-11-12).** The old 5s clip scrolled into an unrendered dark page and snapped back. Re-recorded at 2x from lighthousehq.com: scrolled by `scrollTo` one frame at a time (so the reveal animations fire), held on the hero, eased through every section to the footer, about 12.6s. Plate 2560x1440 (crf 26), cover 1440x810; links carry `?v=2`.

## 2026-11-17 · Selected work sequence

The opening sequence is Idler, Osmosis, SOOT: identity at launch, brand across surfaces, then brand in product. CMS ordering applies after these three. Existing typography, media, filters + the rest of the archive are preserved. Titles describe delivered systems; no new performance metrics or principal-level job title are claimed.

## 2026-11-18 · Portfolio reading pass

The work grid is two columns from 601–1799px (three on very wide screens); one below 601px. This gives identity and interface artifacts room to read. Selected work has a quiet header. Signals move below the work grid on mobile rather than delaying the first project. Case-study overview sits before the hero, followed by 16–18px measured prose, named roles, credits and explicit status. No new colors or typefaces.

Benchmarks reviewed: victorbranddesigner.com (clear role/agency attribution) and rorymccormick.ie (selected work + named disciplines). These informed hierarchy, not copied styling.

- **AFXHQ slated (2026-11-17).** Removed from the work grid at Renaise's request and locked: its record keeps only name, year, title, role and medium, and the case study opens to a Private note with a request-access link. The full copy and row are in git history before commit 165568b.


## Card logos

Every wordmark on a card shares one optical size, not one width or one height. `--lw` on each
card is generated, never typed: `scripts/logo-sizes.mjs` measures each mark's ink ratio and
coverage and sets width = C x ratio^0.75 x coverage^-0.1, with C holding the set's median
height. Strict equal area (ratio^0.5) made MAESTRO 9px tall beside a 15px SOOT; 0.75 was picked
from a contact sheet against 0.5, 0.65 and 0.85. The script's `OPTICAL` map holds the only
hand factors, each with its reason (FLORA 1.1: the swash F sets the box, so the caps read
small). Re-run it whenever a logo file changes. Glyph rows keep the fixed-height rule.

## Type treatment after neuehaus.io (2026-11-24)
Redaction carries every line a reader reads, set tight: story titles at leading .92 (-.025em),
subtitles and card subtitles at 1.15, the opening statement at 1.2, section prose at 1.38.
Diatype steps back to weight 300 and only labels the chrome (eyebrows, facts, role lines, crumbs).
Titles are sentence case everywhere. The rules sit last in index.html's main stylesheet.
