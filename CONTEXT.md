# renaise.com — context log

## 2026-12-27 · Lore opens from Timeline of Work only

- The wordmark goes home (`/`) and a click on the globe goes nowhere; it still drags to turn. The rail's
  Timeline of Work is the one link to lore.renaise.com.

## 2026-10-04 · Aputure: context, sections, /aputure

- Slug `industrial-lighting` → `aputure` (card, #cs-data, search terms, `stage/aputure/`,
  `assets/logos/aputure.svg`, route page). `/industrial-lighting/` is a noindex refresh to `/aputure/`
  so old links land. The card still links out to studioartifice.com/work/industrial-lighting/.
  The Seance CMS still keys this project as `industrial-lighting`, so its year/medium/status no longer
  apply here (baked values stand).
- New case-study component: `briefs` = [{label, pairs:[[term, def]]}], rendered after Problem as
  labeled `cs-pairs wide` sections. Aputure carries Goals, Measure, Scope, Direction, from Renaise's
  brief, kickoff notes and SOW scope (8-week design, 4-month build; Aputure/amaran/Deity/Sidus Link).
- Measure is deliberately general (no Q1 CVR, funnel percentages or revenue projection): those are
  the client's internal figures. Exact numbers are in the 2026-10-04 conversation if cleared to publish.
- Open: year. renaise.com says 2024, studioartifice.com llms.txt says 2025.

## 2026-09-30 · AFXHQ cover in dark mode

Re-recorded the Archive walkthrough with the dashboard in dark mode (same path and redactions; cursor
inverted to white). The shell only picks up `afxhq-theme` on a full load, so the recorder sets the key
and reloads; setting it and changing the hash left the shell light and only the embed dark.

## 2026-09-30 · Copy pass

- **One title per project.** Cards (Sept retitles) and case studies disagreed for Osmosis, Studio
  Artifice and Aputure, and the Seance CMS overrode Idler's panel title with a July one. Case data now
  matches the cards, and the CMS overrides only `year`, `medium`, `status` (+ order). Name/title/role
  are authored here; the store's rows for them are stale. Update titles in index.html, not the CMS.
- Statement: "practice from web to world". Information: dropped the sentence that repeated footnote 1;
  "speculative fiction" once, not science fiction + speculative fiction; "Founder + creative director".
- Case copy: SOOT WORLD spelled one way; SOOT's principle quoted; FLORA "Hieronymus" (matches the
  artifact tile) without naming Bosch twice; Osmosis "match" frontier models (hook and problem agreed
  on match); Idler's dark-category point made once; Studio Artifice impact out of third person;
  Lighthouse process/impact untangled; Veo 3 named consistently; ARTIFACTORY numerals; AFXHQ impact
  no longer repeats the token point.

## 2026-09-30 · AFXHQ case study

- New card + case study: **AFXHQ · Infrastructure for Interoperability** (Artifice NYC's internal
  operations dashboard, afxhq.pages.dev, behind Cloudflare Access). Product filter (All 13 / Product 6),
  Artifice glyph + name, tag Infrastructure, route page `/afxhq/`.
- CTA: new `contact` field on a case study ({label, email}) renders the ledger capsule as a mailto;
  AFXHQ reads "Contact to Learn More" → admin@artificenyc.org. Takes precedence over live/status.
- Cover: a real-time Playwright recording (not the shared browse daemon, which reset mid-capture)
  scrolling the Archive view only, from the chapters to nodes:i, cursor drawn in-page, 0.35s
  crossfade loop. Redacted in-frame: team roster, War Room nav item, chapter gross figures, the
  ONX "(50/50)" term; "ONX Studio" lowercased per partner naming. Views ruled out as sensitive:
  Intelligence/Profiles (CRM), Websites (tokens/repos), Departments (staff), Routines, Interviews
  (unannounced Ch006). Recorder: scratch `afx/rec/rec.cjs`.
- 13 cards leave a single card on the last desktop row.

## 2026-09-30 · Phone socials move to the page foot

Under 900px the six icon links leave the header and close the page, under the footnotes (a dotted
rule above them). One set of links is moved between `.acts` and `nav.socials` by a matchMedia
script, not duplicated; desktop keeps the labelled rail links. Clock + switch stay in the header.

## 2026-09-30 · Phone rail icons

Are.na's icon is now its official mark (from are.na/favicon.svg, fill → currentColor) instead of
the drawn approximation. Phone rail icons 18px → 15px; the 40px tap targets are unchanged.

## 2026-09-30 · Desktop filter pills

Four pills crowded the 234px rail. Counts now show only under 900px, where the pills get the full
width; the status line still announces the shown count.

## 2026-09-28 · The open list, fixed

- Case-study routes are real files: `scripts/build-routes.py` writes `/<slug>/index.html` from
  #cs-data (200, own title/description/cover as og:image, canonical), then forwards to `/?p=<slug>`
  like 404.html. **Re-run it whenever #cs-data or a cover changes.**
- Filters are what a client buys: All 12 / Identity 5 / Product 5 / Site 5 (cards carry
  multi-value data-cat). Depictions is `irl` and lives under All; its crumb reads IRL and hands
  back All. Crumb shows the card's first kind in title case.
- Names: The Artifact Index takes the glyph treatment (Artifice glyph, `assets/logos/artifice-glyph.svg`,
  + name) so it no longer shows the same ARTIFICE wordmark as Artifice Brand Identity. Doubled
  `.nmw` wrappers removed from seven cards.
- Phones: rail links are a 3-across grid of 40px dotted capsules (the filter pills' shape).
- Cards: `.media` is aria-hidden and hover `.sys` images have empty alt, so each link's name is its
  card text. Search reads "Search work" (it only searches the grid).
- Dead code out: smoothLoop (no data-smooth anywhere), .proj .ext, .k-re/.k-ai, stale donate
  comment, duplicate .cs-sw and .cs-shot rules.
- DESIGN.md + CLAUDE.md synced to the build (dark default, Diatype + Redaction, no brand hue).

## 2026-09-28 · /pd + /cd pass; System block standardized

Renaise: "the guidelines needs to be a button and the typography needs to be standardized."
- System block: the guidelines link is now the live-site CTA capsule ("Open the guidelines ↗";
  SOOT's reads "Open Library ↗"), closing the section. The dt/dd row is gone.
- System + Compare type is two roles only. Label: .62rem caps, .1em, --sw4 (table heads, hex,
  tokens, ramp codes). Value: .72rem, 400, --sw2 (names, steps, cells). Hex/token tracking was
  .06em against .1em on table heads; the guidelines dd was weight 300. Face tokens drop the CSS
  "--" prefix ("--institutional" read as "- -INSTITUTIONAL").
- Case study honors reduced motion (plate no longer autoplays, films don't auto-run); the plate
  video carries the card's label.
- Phone search field on the 40px floor; browser theme color matches --bg1 (#e9e9e9); Mythra icon
  outline dotted; the switch uses the site-wide focus ring.

Open (recommended, not shipped): case-study URLs (/soot, /idler…) return HTTP 404 via 404.html,
so shared links preview badly; rail link touch targets on phones; URL 11 / IRL 1 filter carries
little signal; four card videos lack labels and seven cards double-wrap .nmw; DESIGN.md + CLAUDE.md
describe the old cream/Favorit build.

## 2026-09-25 · /pd visual hierarchy pass (+ /cd)

JTBD: a prospective client or collaborator judges the work in one scroll, then opens a case study.
Verdict: patchable. Spine holds (rail → grid → case panel); accretion was in spacing and dead CSS.

Fixed and shipped:
- Rail filter pills overflowed the rail (266px in 234px) once Artifacts joined; tightened type/padding to fit one row.
- Grid row gap 4.4rem → `--row-gap` 3.2rem, shared by projects and artifacts (cards lost their description line).
- Artifact names moved onto the card-title step (.96rem/450) with the same accent hover; source line on the .1em caps tracking.
- Artifact media marked decorative (caption names the link); dropped hardcoded #000 grounds for `--tile`; merged duplicate .art rules.
- Case-study prose and definition text on `--prose-ink`, one voice with the rail bio and CV.
- Guidelines link moved to the end of the System section instead of splitting the specimens.
- Type table: sizes normalized to "4.5rem / 72px" at render time (Idler system is fetched live, so data edits alone don't stick); tabular-nums off there (it widened spaces).
- Phones: 40px touch floor on pills and search.
- Dead CSS removed: .brand sup, .wm .pn, .cs-live*, stale description comments.

Left as is (documented choices): rail links at 1.44rem (DESIGN.md, 2026-08-26); search focus stays off accent (DESIGN comment).
Open: mobile rail links are ~15px tall touch targets; widening them changes the one-row link layout, so it needs a design call.

## 2026-09-25 · Artifacts refine

- One illustration per project (8). Grid goes four across on wide screens so they land as two full rows; two across below 1240px.
- The Idler Shell loop was the one bright tile, and cover-fit clipped the cube. Re-rendered with its #F3F5F2 ground keyed out onto the tile color (#101010), shown whole (contain). Source: ~/Desktop/idler-shell-recording-2026-08-19.mp4.

## 2026-09-25 · Artifacts route to their case study

Each case study now carries an Artifact section (after the written case, before the shots) rendering
the same piece as the index tile. A tile click opens the case study scrolled to that section; tiles
link to `/<slug>#artifact` so a new tab or shared link lands there too. Card clicks still open at the top.

## 2026-09-25 · Vector joins Artifacts

- ARTIFACTORY's artifact is Vector (artifactory-vector.pages.dev); its case-study Artifact section links "Open Vector ↗".
- Tile image is the tool's panel (unit set + motion modes). The 3D stage could not be captured: headless Chrome (swiftshader and metal) renders an empty WebGL stage, and a headed CDP Chrome closed its tabs. Swap in a real Capture/Download from the tool when available.
- Artifact grid column count now follows the count (4 when divisible by 4, else 3) so rows fill.
- Open with Renaise: whether artifacts should carry provenance ("made in Vector / ARTIFACTORY") with tools as instruments.

## 2026-09-25 · The Shell + Sequencer

Vector is the tool that made the Idler Shell (Renaise). The tool keeps its name (live site
unchanged). On renaise.com its tile carries a descriptor only, "Sequencer for the Shell", and sits
right after the Shell; the Shell's caption reads "Idler · 2026 · Made in Vector" and the Idler case
study's Artifact caption links to the tool.

## 2026-09-25 · Artifacts become a section

Four pills read wrong, and Artifacts isn't a filter over projects; it's a different kind of thing.
Moved out of the rail pills into its own section after the work grid, in the CV row anatomy
(label left, 3×3 grid in the body column, two across on phones). Rail filters back to All / URL / IRL.
The section's row rule is its only divider (card border dropped to avoid parallel lines).

## 2026-09-25 · Copy pass, Information, SOOT artifact

- Deslop: rail statement (dropped "industrial knowledge worker", "bespoke"), Information paragraph and
  footnote 1 no longer repeat the "made-up artifact tests the idea" line; slogan-shaped sentences
  rewritten in Studio Artifice, Artifice brand, Idler and Lighthouse case studies; ARTIFACTORY title case.
- Information: all text in --prose-ink; company logos inline at full strength (--accent) with a
  word-space either side.
- SOOT artifact: the Spaces rail (+ and four Space avatars from SOOT's own UI, cover frame) replaces Trail.
- Every case study opens with a See live site CTA (SOOT → soot.com); Veo shows In production.
- Card/case titles can be overridden at runtime by the Seance CMS store; repo edits to titles may not show if the CMS has its own.

## 2026-11-23 — /pd refine pass + Idler + case grid
- Card logos: Safari cut MAESTRO/SOOT (padding + mask-origin:content-box inset); removed. Sizes generated by scripts/logo-sizes.mjs (ratio^0.75, coverage^-0.1, FLORA x1.1).
- Shell: a 6-frame 2fps re-render read as jitter; restored the 30fps turn. Contain on #101010 so the square isn't cropped in 4:3.
- 320px sideways scroll (About rows) fixed; [1] footnote and About links get real tap targets; click-to-load embeds no longer dead under reduced motion.
- SOOT: `frame` shot type = click-to-load Figma prototype (Liquid Metal library). Needs the Figma file link-viewable or visitors see a sign-in.
- Case grid (gridify): plates in one 8px gutter, `half` = two across, text sections as tinted cards. After portorocha.com/tinder.
- Idler cut to deliverables; identity board (comp) restored.
- Open: Artifactory cover (waiting on Renaise).

## 2026-11-24
- Aputure back to its pre-PR #2 state (e4dc093): copy, the before/after slider on stills, the two homepage pairs, the original cover loop and after-v2.jpg. The motion assets stay in stage/aputure, unreferenced.
- Globe: spin is now 0.05 rad/s scaled by frame time (was 0.0016 per frame, so double speed on 120Hz and a stutter on every dropped frame); tiles lost their opacity transition, which frame() was restarting 145 times a frame.
- Every cover moves and every hover is a still. Artifactory: the pieces loop is the cover, the build still the hover. Maestro + Depictions hovers are now their posters. rememe has only a still, so it drifts (cvdrift, off under reduced motion).
- AFXBOT: the Studio Artifice humanoid stands in as a placeholder, tagged "WIP · Placeholder".
- Mythra cover shows the whole recorded window, centered on black (`.cover.whole`); it was bottom-anchored with a 6% inset and cut at the card's foot.
- AFXBOT placeholder removed; WIP now reads "In Development".
- "Instrument" retired as a label: the tag, the lightbox kind, the "Made in" tag and the globe tip now say Tool / Live tool.
- Artifactory cover re-rendered cool and untextured from scripts/artifactory-pieces.py (Blender 5.3, Eevee): stage/artifactory/pieces.mp4, hover = pieces-sheet.webp (the six, 3x2). The old warm, textured hover.mp4 stays unreferenced.
- Case panel: Problem/Process/Solution/Impact lose their plates for dotted dividers; every eyebrow (section labels, ledger, captions) is sentence case at .72rem, opacity .6.
- Mythra cover: summon-169.mp4, the recording cropped to its window and padded to 16:9 on #060606, so it fills the card with no texture slivers.
- AFXBOT: the humanoid figure is its cover (whole, on black); tag stays "In Development".
- Fielder opens on the interface video; hover shows the bunny cover (rest.jpg lost its .rest inversion).
- rememe: data-cat "identity interface", tag "Identity + Interface".
- Artifactory cover is now edit mode on the live tool, the whole UI in view (edit.mp4, 12s, scripts/artifactory-edit-capture.mjs); hover = the finished sculpt still. pieces.mp4 (Blender) stays unreferenced.
- Artifactory cover re-shot as one whole use case: pick a base mesh, pull back so the form sits at ~40% of the view, sculpt with X symmetry (draw, inflate, crease, smooth), check wireframe, open Export. 14s; hover = the Export menu still.
- Work grid: a dotted vertical rule in the middle of each column gap, drawn on .layout (::before/::after) so filtering never breaks it; two rules at >=1800px, none at <=600px.
- Artifacts row: every tile contain, no inset, centered, on a ground matched to its own edges (set once in LIST).

## 2026-11-24 · Story format, social card, globe hover
- Case panel: dotted rule down the gutter between the text column and the creative (`.cs-split::before`).
- Facts (`.cs-ledger`) on a 3-column grid (2 on phones) so rows align; the Link field names its host (idler.ai), and the closing "Live" row is dropped when it repeats that link.
- Artifact plate in a story loses its one-off dotted border, matching every other plate.
- Social card: `scripts/og-card.mjs` renders assets/og.jpg (2400x1260) + og-1200.jpg from the live globe, signature + bio line. The 800px 5MB GIF is gone (X never animated it, one frame caught an unloaded tile). og:image and twitter:image both point at og.jpg?v=7.
- Globe turns at one speed always; half speed on hover read as stopped.
- Type after neuehaus.io: serif titles/subtitles/card subtitles set tight, sans labels at 300; titles sentence case; five opening lines rewritten so they stop restating the title.
- Idler card cover = idler.ai Skill Profile sweep (scripts/idler-skill-profile-capture.mjs); story still opens on the tabs clip.
- Rail: Public work link removed.
- Light mode: ink #646464 / alpha steps on rgb 100; globe rim fades to the page in light (opacity .02+.98*f^1.9).

## 2026-12-29
- Specimen (specimen.studioartifice.com) added after ARTIFACTORY: card, case study, /specimen, /work/specimen. Cover = the live site recorded (stage/specimen/cover.mp4), hover = the Relations view.
- ARTIFACTORY cover re-shot in Object mode, the view the tool opens in now: stage/artifactory/object.mp4, hover object-end.webp. The Edit mode recording (edit.mp4) stays unreferenced.
- build-public-index.py and sync-work-pages.py escape apostrophes differently, so running one rewrites pages the other wrote. Only commit the pages you meant to change.
- Specimen card, same night: the Artifice mark is off it; the name is a serif wordmark (assets/logos/specimen.svg, Libre Caslon Text 540, outlined). Cover = Specimen's own social thumbnail, redrawn at 16:9 from that repo's cover/cover.html; the site recording moved into the case study as tour.mp4.
- ARTIFACTORY now reads RELIQUARY on renaise.com (Renaise). Name only: the slug, /artifactory, stage/artifactory and the live link (artifactory.codexfoundry.com) are unchanged.
- RELIQUARY cover = relics.mp4: 8 neutral objects from the live tool, no interface, one full turn each in an 8s loop on Washi + Concrete (scripts/reliquary-relics-capture.mjs reads the tool's own canvas, desaturated to 35%). Hover + first story shot = relics-ui.webp, the tool on a pale ground. object.mp4 is unreferenced.
- Studio Artifice leads with the identity: cover = brand.studioartifice.com, then the site (identity-site.mp4); hover = the marks. The story has 5 guideline screens before the two figures. Title "Brand Identity + Site for Studio Artifice".
- Codex Foundry is "A Digital Metalsmith Shop" (Renaise). Cover, hover + the story shot re-shot from the live site after its own update (Reliquary + Artifactory listed separately). Site copy says "started in 2025", the card says 2024.
- Reliquary links go to reliquary.codexfoundry.com. artifactory.codexfoundry.com is being handed to the poster editor, which keeps the name Artifactory.
- Later the same night (Renaise): RELIQUARY cover = the interface in use on neutral grounds (ui.mp4), hover = the relic grid still; the grid film moved into the story. Studio Artifice cover = studioartifice.com alone, filmed at 1024 wide so the layout fills the frame (web.mp4), hover = the marks.
- Signature: aberration fringe under the ink (.sig-mk .ab), red inside, blue outside. It opens once the ink dries; hover widens it.
- Globe reshuffled: atlas.json `order`, written by stage/globe/shuffle.py (run after build-atlas.py, any seed). No tile sits beside one from its own project.
- Phone links row: 1rem, one line, 44px targets.
- Maestro re-recorded from the live builds (app-*.mp4, p-maestrocms with the clock set to 2026-10-18 18:10, the member app's own demo date, so both sides show the same concert). Cover = staff portal + member app; hover = the identity board, whose film moved into the story. Copy follows: the CMS section is now called Platform.
- Osmosis title: Identity + Site for an RL Lab.
- Studios + Roles: Porto Rocha, Interface Designer, 2026 (added at Renaise's direction). The role only: no client or project is named.
- RELIQUARY cover = sculpting in Edit mode (sculpt.mp4: egg to marble head, 2x speed), hover = the finished head; the Object mode film moved into the story. To refilm: stay in Edit mode, since leaving it resets the camera; drag 80px right to square the mirror plane to the camera.
- Milestones: Onassis ONX Fellow is back (removed 2026-11-29), year only like its neighbors; the Prompting Playbook row carries the Studio Artifice logo in place of the typed SAFX.
- Signature aberration doubled (--ab .034 to .075, hover .12).
- Footer wordmark: the same aberration, inside its shader (uniform o = spread). Opens on scroll into view, wider on hover, static under reduced motion.
- The Artifact Index title: The Artifacts of Science Fiction. Maestro cover refilmed with the phone filling its frame (the patron app reserves a 15px scrollbar gutter inside the preview iframe; removed for filming only).
- Artifice Store (store.artificenyc.org) added after Artifice NYC: card, case study, routes. Images are the ones live on the shop on 2026-12-29 (AI-generated models, said in the case study text; captions do not show on the page). Status is In development because the shop lists every item as not available to order.

## 2026-12-30
- Studio Artifice: hover = the vertical lockup on the cover's gray (lockup.webp). Case study rewritten around web to world; its facts come from brand.studioartifice.com and the Work index.
- Prompting Playbook (manual.studioartifice.com) added after Specimen: card, case study, routes. Cover = the live book's pages turning, filmed 2026-12-30; refilm if the book's cover changes.
- Prompting Playbook refilmed from the newest build of the book; title is "Explain Generative Media like I am 5", her wording.
- Artifice Store follows the shop's 12-30 set: campaign.mp4 (pairs of model shots on white), zip jacket, tank top + cigarette case in, sticker sheet out.
- Fielder, Moshpit + Codex Foundry covers refilmed from the live sites on 2026-12-30.
- Luna100: cover at half speed (interpolated to 30fps); role = Design Producer via Studio Artifice; the weekend + format lists are out.
- Globe: at most 8 images per project (CAP in stage/globe/build-atlas.py) so no project dominates; the newer projects are in, gradient grounds are out.
- Vamos: 5 design system shots, and a second link to worldsite-vamos.pages.dev/design-system through the new optional `more` field in cs-data.
- Luna100: six signage images added at Renaise's go-ahead, labeled as mockups in the text. Later that night she removed two, the brick-building banner + the check-in desk; do not bring them back.
- Artifice Store: the cover film now cuts to the shop website scrolling, and hover shows the site (Renaise: it should reveal the website).
- Codex Foundry's year is 2025 (Renaise).
- Artifice Store: the film opens on the website, hover is the hat front + back (her order). About text = New York market research; sources: pfnyc.org fashion report (Sept 2024), the store's own 2026-11-13 price comparison, Who What Wear on NYFW spring 2027.
- Logos in Milestones, Studios + Roles, Information: the art ran to the edge of its file and got shaved, worst on Studio Artifice. Each file now has 6% clear space and its --r/--h grew to match. Keep that space in any new logo.
- Symbiota: same original film (biota_fish.mp4), only the frames where the whole fish is in view, slowed and played out and back, so nothing is cut and the loop has no ghost.
- Fielder, Vamos + Prompting Playbook refilmed from the live sites. The Playbook has 46 pages and a new fourth chapter on the history of generative media.
- Information explains web to world; footnote 1 points to it.
- /cd pass: footnote links are underlined, CV links fill their row for taps, light --sw3 is .97 so years + roles pass AA.
- Fielder, Specimen, Vamos + Prompting Playbook updated from their live sites. Fielder: Are.na shelves (credited to their owners), depth, new controls; stills use the museum sets, not other people's channels. Specimen: 300 families, timeline of 135 (1495 to 2025). Playbook: the 3D cover.
- Vamos shows and links v2 (url-fk-vamosv2.pages.dev), by Renaise's call. The rebuild at url-fk-vamos.pages.dev was shown for a few minutes and rolled back; don't switch to it without asking.
- Studio Artifice card: hover shows the office; with a mouse, the picture opens office.studioartifice.com (`data-go` on .media) and the title opens the case study. The case study links to the office too.
- Moshpit refilmed: depth, focus on hover, the picture view menu, Record. Fielder gained its detail view. Prompting Playbook checked, no change since the last film.
- Hover covers are brand posters (Renaise): Fielder = the Visual Researcher rabbit (`fielder/rest.jpg`), Vamos = the ring over the sea (`vamos/cover-still.webp`), Moshpit = its own opening screen (`moshpit/pit.webp`).
- Prompting Playbook redesigned that day (black and white walking figure, serif text): new film, stills + case study text. Hover = the leap + giant spread.
- System samples use open-license stand-ins for paid brand fonts; see DESIGN.md, Faces.
- System block: one template for all nine identity + design system pages (`systemBlock()`), same groups, order and spec columns (Renaise). Biota has its colors + type from the app's tokens, Studio Artifice its type ladder, SOOT its colors + face. Maestro + Biota are now under Systems. Idler's baked values match its live guidelines again (five accents).
- Reliquary cover is a new demo film: object, material, light, export, then carving in Edit mode. Filmed one frame at a time on a stepped page clock, so a busy Mac can't make it stutter.
- Specimen now reads Artifoundry and links to artifoundry.codexfoundry.com (Renaise). Slug, /specimen and stage/specimen are unchanged. Wordmark redrawn in the same face (assets/logos/artifoundry.svg, Libre Caslon Text 540). Numbers updated to the live site: 1,167 typefaces, 596 open, 1469 to now.
- Maestro is identity only (Renaise): cover = the identity board, hover = the guidelines cover, filed under Identity + Design systems. The staff portal, member app, Lab and software references are out of the case study; their files stay in stage/maestro because digital-platforms/v2 uses some.
- Reliquary hover = its current opening screen, the peeled sphere (peeled.webp). Playbook refilmed after its same-day type change (Newsreader, circles in place of hexagons).

## 2026-12-30 · Social card: signature at the center
- Preview title is "Renaise · Creative Director" (og:title + twitter:title). The browser tab title is unchanged.
- `assets/og-signature.{gif,mp4,jpg}`: her signature, small, at the center of the globe. The globe holds 3 times the site's tiles and is dimmed from the middle out. One turn in 28s (was 14s). No tile is highlighted.
- `scripts/og-globe.mjs` runs it: signature from the live page, frames from `og-globe.py`, palette from `og-palette.py` (ffmpeg's own turned the fringe gray). Chrome is not used for the globe: at this density it dropped tiles and the loop flickered. The palette step stops on a flicker.
- Maestro's reference logos (Mercury and the like) are left off the card. Bump `?v=` in index.html after a new render. The old og-globe files stay for digital-platforms/v2.
