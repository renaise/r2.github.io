---
updated: 2026-12-14
---
# renaise.com

## Purpose
Personal portfolio; brand + product systems with named individual roles.

## Map
index.html owns cards + case-study data. DESIGN.md defines visual rules. scripts/build-routes.py and scripts/sync-work-pages.py generate project routes.

## Interfaces
GitHub Pages publishes main from renaise/r2.github.io to renaise.com. CNAME must remain.

## State
Case-study images and videos fit their full source frame on desktop and mobile.

Card covers and alternate previews show the whole frame on phone and desktop; rememe is labeled Recomposable Meme Templates.

Phone layout has a larger search field, balanced filter rows, and tighter card spacing.

The Bungees homepage card links to https://bungees.codexfoundry.com.

The Bungees card uses the cover built by the Bungees site (its og.png).

Bungees replaces AFXBOT on the homepage, with one bottom-left In development badge.

Six Artists, One Brief is the case-study title; The Depictions of Original Sin is the film title; Google Labs / Flow remains credited.

All homepage cover labels share the Artifice card’s bottom-left inset.

The in-development card uses one status badge at the bottom left of its cover.

The homepage chronology link reads “Timeline of Work” and points to lore.renaise.com.

Maestro case study uses the deck’s uncropped 16:9 staff demo as its first walkthrough; the deck-sharing flow is unchanged.

Principal-brand portfolio pass published + verified on renaise.com: Idler, Osmosis, SOOT lead; preserved archive + design identity.

## Decisions
Lead with delivered systems + individual scope, without invented business metrics. Preserve Osmosis collaborator credit and add existing SOOT collaborator credits.

## Log
- 2026-11-17: Reordered selected work, clarified positioning + three case-study introductions; routes regenerated and deployment verification pending.

- 2026-11-17: Published 7f80fc2 through GitHub Pages; build reported built, live domain returned new intro + Idler/Osmosis/SOOT order. Desktop/mobile Chrome QA: 19 projects, working SOOT panel/credits, no JS errors or mobile overflow.

- 2026-11-18: Visual reading pass: larger two-column plates, work heading, mobile Signals relocation, case intro before hero, readable prose + explicit status; responsive QA pending.

- 2026-11-18: QA passed at 1440, 768, 390 + 320px: no document/panel overflow or JavaScript errors. LinkedIn fix 4aa0a1b verified live; homepage FLORA 404 replaced with existing local case route, Biota card points to public overview instead of restricted prototype. External 403/999 responses are access restrictions, not asserted as dead links.

- 2026-11-18: Cut portfolio copy to concrete work: rewrote introduction, 18 project titles/hooks + three lead case studies; preserved attribution, status + links.

- 2026-11-25: Added the deck’s silent looping Maestro staff demo to the public case study using footage of the public prototype.

- 2026-12-01: Homepage focus for OpenAI CD (Data + Interactive Visualization, NYC): three websites lead (Idler, Osmosis, Aputure) with labeled plain lines; other 18 behind "See all work" (#all); search/filters hidden until then. Statement = original form, "creative director". Globe + logotype open lore.renaise.com. Live 187f788.
- 2026-12-04: rail revamp (Lore top right of the rail, phone links row; globe square; links at statement scale); deck email field one control; featured titles + case study subtitle in the sans; rail sticky restored after a position:relative regression (63d1e24).
- 2026-12-06: Idler cover rebuilt crisp from the native 2560 render (no frame blending, chart 1.11x); hover = light Shell on the chart's ground. Globe moved to the footer under Lore; rail clamped, widening reveals the Renaise logotype.
- 2026-12-06: Signature retraced (dry-ink tail bridged into one stroke); hover logotype removed; footer = wordmark, one rule, one row on the CV grid (marks · footnotes · Lore + globe); one rule weight site-wide (--line-soft = --line).
- 2026-12-06: Reformat. Rail links = CV ledger rows (name left, arrow right, dotted rule, .9rem). Footer row on the CV grid: Lore label pill + globe | footnotes | studio marks right.
- 2026-12-06: Design-mode pass. Rail links one row at the foot (no rules/arrows), rail frosted + edge fades; Information without row/section rules; artifact tiles unframed.
- 2026-12-06: One grid. From 1100px Information/Milestones/Studios + Roles and the footer row sit on the 4 page columns (label col + 3 Artifacts tracks); 1500+ all three side by side.
- 2026-12-06: Globe back in the left rail (centered between switch and links; phone = under the statement). Rail hover widening removed.
- 2026-12-06: Selected / All work switch removed; the grid is home again. Tabs: Identity, Interfaces, Sites, Systems (Systems = projects with a documented design system in cs-data). SOOT 'Context / Genesis' block rewritten as 'The name'.
- 2026-12-06: Systems = design systems only: Idler, SOOT (Liquid Metal), FLORA (Hieronymus); under that tab the plate label names the system from cs-data system.named. Rail: one control size, links with icons 2x2.
- 2026-12-06 Rail 360px from 1240px, icons at text height (.9em) desktop + phone, phone links carry icons; footer notes .78rem, Lore + marks share a row on phones.
- 2026-12-06 Equal-ink icons (LinkedIn as 'in', Are.na/Email + studio marks scaled by 1/sqrt(coverage), measured); wordmark fit script fixed (NaN gap) so it spans the row again.
- 2026-12-06 Card previews framed: captures inset 5.5% whole (contain) over the frost, no hover zoom; .bleed keeps full bleed for Original Sin, Artifice Brand, rememe.
- 2026-12-06 Window inset 10% (80%); Maestro first in authored order (CMS store has 11/20 slugs, inert); Lighthouse cover reversed (footer first, v=3); Artifact Index cover re-captured from live (v=2).
- 2026-12-06 Copy sweep for a 5-minute read: 25 lines made literal (no inference), Vamos case tightened; sync-work-pages.py now handles the one-line page form (19/20 pages were silently skipped).
- 2026-12-07 · Copy pass 3 (cards, rail, case studies plainer); Maestro references fixed (screenshots were 648px tall: img height attr beat aspect-ratio) and reformatted Pattern / In Maestro; every reference mark [1][2] now in the sans.
- 2026-12-07 · Project view: rail compacts to 264px (--rail under .cs-open), filters wrap. Horizontal rules lighter (--hr .26/.30) with 1px dot / 3px gap via border-image. Mercury, Ramp, Sanity reference GIFs + posters cropped to content, shown 4:3 cover (full bleed).
- 2026-12-07 · Compact rail: icons only (22px), no filter tabs. Maestro refs: Sanity removed; all 4 files on one 1054:618 frame, whole dashboard kept. Captions .8rem at --sw3, full opacity. Caption copy pass (Depictions, Biota, Maestro, FLORA). Rules denser (2px gap) and a touch stronger (.34/.38).
- 2026-12-07 · Compact rail: icons sit just above the clock row (acts row-gap 0, foot padding .35rem).
- 2026-12-07 · Phone (<=600px): mark stacks over a full-width statement, tighter gap above the grid, card window 88%, AFXBOT 'In Development' spacing fixed (tnum widened the space).
- 2026-12-08 · Project subtitle sweep: 18 card/case titles rewritten (specific, no repeats of the name or a neighbor's verb); routes, /work and llms.txt regenerated.
- 2026-12-08 · rememe: new 2144px cover, research + vision slides, Context copy, year 2022–23; FLORA card moved ahead of SOOT.
- 2026-12-08 · Depictions flyer shown at its own portrait ratio (poster flag, 34rem), no longer letterboxed in 16:9.
- 2026-12-08 · About + rail statement refined; Biota 2025–26, Designer + Developer, impact restated from cf-biota CONTEXT; playbook row now SAFX Prompting Playbook (no Artifice mark on commercial tooling).
- 2026-12-08 · Format pass: every case-study media ratio checked against its file; Depictions moodboard (3:1), show-159 (3:2) and the two portrait show photos (halves) no longer letterboxed. Stage media now honor half. All 19 case studies clean at 390 + 1440 (no overflow, broken or upscaled images).
- 2026-12-08: PRIV deck + brand.studioartifice.com applied: Maestro research/shapes/color refs + review finding; SOOT explorations/handoff + problem; FLORA node library; Fielder focus/select/views + 4 views + demo size; Moshpit cluster; Studio Artifice guidelines cover, figure pair, phase colors from the brand site.
- 2026-12-08: Idler card moved ahead of Maestro.
- 2026-12-08: SF Compute identity added (from Figma SAFX ID SFC), before Maestro; SOOT after Aputure; CineBox after Lighthouse; Codex Foundry dated 2024.
- 2026-12-08: SF Compute moved off renaise.com to Lore only (Renaise).
- 2026-12-14: Renamed the homepage Lore link to Work in order and removed its duplicate subtitle; destination unchanged.
- 2026-12-14: Kept the bottom-left In development cover badge and removed duplicate card status text.
- 2026-12-14: Unified cover-label placement at the bottom left on desktop and mobile.
- 2026-12-14: Renamed the homepage chronology link to Timeline of Work; destination unchanged.
- 2026-12-14: Updated the film case-study title and preserved the film name and Google Labs / Flow credit.
- 2026-12-14: Renamed AFXBOT to Bungies and updated its description to reflect the standalone knowledge-base tool.
- 2026-12-14: Replaced the Bungies cover with the supplied rabbit artwork; retained one bottom-left In development badge.
- 2026-12-14: Linked the Bungies card to the standalone prototype; retained its single status badge.
- 2026-12-14: Studio Artifice retitled "Site + Identity for Studio Artifice"; "design studio" dropped from its copy.
- 2026-12-14: Bungies card titled "Agentic Habitat".
- 2026-12-14: Biota navigation map image recaptured from the current p-biota map (full tree, new legend); caption updated.
- 2026-12-15: the Depictions card and case study renamed "Google Labs" (was "Six Artists, One Brief").
- 2026-12-15: Bungies card titled "Multiplayer Agentic Habitat".
- 2026-12-15: SOOT titled "Vector Search with Visual Collections"; Osmosis titled "Identity + Site for Forward Deployed RL".
- 2026-12-15: Lighthouse cover slowed 3x, Codex Foundry cover 2x (re-encoded with blended frames) so card covers move at a similar pace.
- 2026-12-15: Refined the phone search, filters and portfolio card spacing without changing desktop or cover labels.
- 2026-12-15: Removed mobile cover cropping and updated the rememe title.
- 2026-12-15: Updated the Codex Foundry subtitle to Consumer App Studio.
- 2026-12-15: Extended uncropped cover and hover framing to desktop.
- 2026-12-15: Prevented crop on case-study imagery, videos and reference previews at all widths.
- 2026-12-16: Title polish: rememe spelling fixed to "Recomposable Meme Templates"; Moshpit retitled "Shareable Collections from Saved Posts" (the app imports Instagram, Are.na, YouTube, Pinterest + Wikipedia). Titles Renaise set 12-14/15 kept as written.
- 2026-12-16: Moshpit hook now names every import source (Instagram, Are.na, YouTube, Pinterest + Wikipedia), replacing "Instagram data export".
- 2026-12-19: Signature writes itself in pen order (33 sequential SVG masks) on load, hover and focus.
- 2026-12-19: Bungies renamed Bungees; card links to bungees.codexfoundry.com; cover swapped for the Bungees site's own, since the old art had "bungies" in it.
- 2026-12-19: Idler wordmark added to the Idler cover (top left of the white plate), at rest and on hover.
- 2026-12-19: Idler wordmark removed from the Idler cover again (Renaise); the logo lives in the row under the card only.
- 2026-12-19: Signature keeps a faint ghost of itself while it writes, so it never goes blank (Renaise).
- 2026-12-19: Signature's faint ghost removed (Renaise); on hover the old ink lifts just ahead of the pen instead, so it still never empties.
- 2026-12-19: Luna100 added as the first card (event production, per the signed SOW; the client leads identity + programming, so the card makes no design claim). Cover = the banner wall on vasariinstitute.org/luna, 20s loop; hover = that site's link image. Card links straight out.
- 2026-12-19: Idler cover fixed: it was a white plate on a gray smear with the chart labels against its edges. Film re-rendered at 90% on its own ground (#f2f2f2) as stage/idler/card.mp4 + card.jpg + card-hover.jpg, card is .bleed. The old profile.mp4 stays for /digital-platforms.
- 2026-12-19: Luna100 card credits event production to Asimov Collective (Renaise); her role stays Production Lead.
- 2026-12-19: Luna100 role line is now "Co-Production with Asimov Collective" (Renaise), replacing the Production Lead line.
- 2026-12-19: Luna100 has its own page (/luna100, /work/luna100), public facts from vasariinstitute.org/luna only; its card opens that page instead of leaving the site. Bungees card: current cover (bold wordmark) + "A Multiplayer Agent Habitat".
- 2026-12-19: All 22 grid covers inset on a gradient of their own project's colors (Renaise: "gradient blur across all of them with an inset cover"). .bleed is gone, Idler, Original Sin, Artifice + rememe included; gradients from scripts/build-grounds.py, no live blur.
- 2026-12-19: Plate opacity follows each cover's lightness (Renaise: "make sure the opacity matches the content", "lower the opacity threshold"): --go, .27 to .63, was 1. Bungees cover: wordmark moved up under the rabbits (29px to 9px at 1200 wide), now true 16:9.
- 2026-12-19: Computed plates no longer used (Renaise: "use the color hues from the creative exactly like the logic this morning"). All 22 plates are the blurred poster again, covers stay inset. Includes the #work background-size:contain rule, which the gradient commit had dropped.
- 2026-12-19: Bungees cover is the live site (Renaise: "have the bungees site be the cover"): a 12s loop of its desktop, stage/bungees/site.mp4, recorded from bungees.codexfoundry.com. The rabbit lockup shows on hover.
- 2026-12-19: Signature writes in ink, once (Renaise: "more like an ink signature", "dont awkwardly loop it"): thin wet line soaking to full width, slow in curves, quick tail, dries from --accent to --ink over 4.2s. No replay on hover; hover only shifts the color.
- 2026-12-19: Bungees and Mythra cards carry their logotypes (Renaise). bungees.svg is the site's own drawn wordmark (src/art/wordmark.json); mythra-wordmark.svg is the coin + MYTHRA lockup traced from the 7680px cover. rememe is the only name still set as text.
