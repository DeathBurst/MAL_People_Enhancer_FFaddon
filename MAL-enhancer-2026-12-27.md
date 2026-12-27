PROJECT STATUS REPORT

Project: MAL People Page Enhancer
Status: Completed development - V1.5.0 "My List filters" released
Date: 27 December 2026

========================================
PROJECT SUMMARY
========================================

One-sentence goal:
Improve the usability and information density of MyAnimeList People pages by grouping repeated voice-acting appearances into distinct character roles and presenting them through interfaces suited to desktop and mobile.

Current status:
Feature-complete, no new major version planned.  
Unless inspiration strikes or suggestions come in.  
Maintenance and bug-fixes slowly happening.

Current scope:
- Self-distributed Firefox extension.
  - XPI signed by Mozilla.
  - Automatic updates enabled and validated.
  - Signed releases hosted through GitHub Releases.
  - updates.json hosted through GitHub Pages.
  - Release-asset download counts available through GitHub.
- Processes the currently open MAL People page.
- Voice Acting Roles only.
- Supports MAL's desktop and mobile layouts.
- Groups appearances by MAL character URL.
- Computes role-level metadata from grouped appearances.
- Detects a useful franchise or source-title label.
- Provides an actor-level career summary above the desktop table.
- Uses a redesigned desktop table and a separate mobile card-list interface.

Explicitly out of scope:
- Crawling.
- Batch processing.
- Database or persistent collection of MAL data.
- Large-scale scraping.
- Name-based People-page lookup.

========================================
CURRENT ARCHITECTURE
========================================

Tech stack:
- Firefox WebExtension using Manifest V3.
- MPL-2.0 license.
- Vanilla JavaScript.
- DOM APIs for parsing and rendering.
- Separate content.js and content.css files.
- Git and GitHub for source control.
- Mozilla Add-ons Developer Hub for signing.
- GitHub Releases for signed-XPI distribution and download counts.
- GitHub Pages for updates.json hosting.

Main files:

- manifest.json:
  - Defines extension metadata and version.
  - Registers the content script and stylesheet for MAL People pages.
  - Contains the stable Gecko extension ID.
  - Declares that the extension collects no data.
  - Points Firefox to updates.json.

- content.js: main logic file

- content.css:
  - Contains static desktop and mobile presentation rules.
  - Styles combined columns, header controls, dropdown menus, portraits, and expanded lists.
  - Generally inherits MAL's active theme colors.

- updates.json:
  - Maps the extension ID to available signed versions.
  - Points Firefox to signed XPI assets hosted through GitHub Releases.

- Testing and inventory resources:
  - Franchise benchmark:
   - Provides regression testing for the title-based franchise-detection heuristic.
  - Node built-in test runner tests content.js without dependencies or a build step.
  - Inventory scripts identify long-running TV and non-TV entries using MAL pacing and resumable caches.
  - CSV and Markdown reports record qualification and staff/voice-actor presence.
  - A manual career-start detection benchmark lists People pages with known edge cases.

The project remains a build-tool-free vanilla JavaScript extension with a separate CSS file. Modularization is not planned unless a concrete structural need emerges.

========================================
RELEASE STATUS
========================================

V1.2 - Franchise detection:
- Released.
- Added title-based franchise/source-name detection.
- Tuned against a benchmark containing more than 20 difficult cases.
- Remaining heuristic failures are accepted limitations.

V1.3 - Mobile support and career-summary improvements:
- Released.
- Added automatic desktop/mobile DOM detection.
- Added mobile parsing, grouping, and rendering.
- Added an improved desktop career summary.
- Automatic updating from the previous version was validated.

V1.4 - Desktop Table Redesign:
- Released.
- Consolidated the desktop table into three information-dense columns.
- Replaced hidden header cycles with visible and discoverable controls.
- Added role span and improved date handling.
- Added a unified primary/secondary ordering-state display.
- Stabilized column widths during Role filtering.
- Improved date display and fallback behavior when data is missing.

V1.4.5 - Career-start accuracy:
- Released.
- Excluded leading chronological Supporting credits in reviewed long-running entries from career-start calculation.
  - Manually curated list of 91 entries: 82 TV entries and 9 non-TV entries with staff/voice-actor credits .
- Added post-filter career-gap anomaly detection over 12 months.
- Marked fully filtered career starts as uncertain and flagged CM/PV-start gap uncertainty.
- Added automated Node tests and a non-TV inventory workflow.

V1.5 - My List integration and appearance-list redesign:
- Released.
- "My List" filters interaction with the enhanced table.
- Some improvements to the career summary.
- Provisionally the last major feature release.

========================================
IMPLEMENTED FEATURES
========================================

Core functionality:
- Voice Acting Roles parsing.
- Grouping by MAL character URL.
- Repeated character metadata validation.
- Favorites and appearance counts.
- Character portraits and links.
- Expandable appearance lists with entry links.
- Franchise/source-title detection, with higher accuracy on desktop.
- Original MAL content remains available below the enhanced section.

Desktop features:
- Actor-level career summary:
  - Count of total appearances, distinct roles and fraction of Main roles.
  - Date of first and latest role, career span, and ongoing-career indication.
    - Leading long-running Supporting credits excluded from career-start calculation  
      because MAL reports only the series' starting date, not the role's first appearance.
  - First Main role and time from first role to first Main role.
  - Anomaly lines for gaps over 12 months between consecutive reliable roles.
  - Explanatory markers and notes for uncertain career starts.
- Enhanced table inserted above MAL's original table.
- Clickable headers for sorting and filtering.
- Supports MAL's native "My List" filters as well.
- Main/Supporting/Mixed role classification.
- Role-level first/latest appearance and role-span calculation.

Mobile features:
- Compact grouped role cards stacked vertically above MAL's original Voice Acting Roles header.
- Favorites-first ordering, with appearance count as tie-breaker.
- Clickable enhanced header that collapses or expands the grouped list.
- Simulated sticky enhanced header while scrolling.
- Sticky behavior ends when MAL's original Voice Acting Roles section is reached.

Distribution:
- Mozilla-signed self-distribution.
- GitHub repository under a pseudonymous account.
- MPL-2.0 licensing and source notice.
- GitHub Pages update manifest.
- GitHub Release XPI assets.
- Validated automatic updates.
- Per-release-asset download counts.

# Additional technical considerations

The rest of this file documents the technical choices made for the existing features, the known tradeoffs and limitations, and other options that have been considered or could be implemented in the feature, with one section per feature.

========================================
DESKTOP UI REDESIGN PRINCIPLES (v1.4)
========================================

Implemented display changes:
- First and Latest Appearance merged into one Career column.
  - First appearance displayed on the first line.
  - Latest appearance displayed on an indented second line with an arrow.
  - Single-appearance roles display only one date.
- Favorites and Appearances merged into one Popularity column.
  - Appearance count.
  - Role span.
  - Show/Hide appearance-list control.
  - Favorites on the same line as the Show/Hide control.
  - Single-appearance roles omit the span.
- Role classification merged into the Character cell.
  - Linked character name and muted role type on the same line.
  - Bullet separator between them.
  - Franchise/source title below.
- Standalone Role, Favorites, Appearances, First Appearance, and Latest Appearance columns removed.

Common sorting logic:
- Sorting uses stable single-criterion sorts.
- The latest selected criterion becomes the effective primary factor.
- The previous primary remains the effective secondary factor through stable row order.
- The primary factor is underlined and displays an arrow.
- The secondary displays only its arrow.
- Older indicators are hidden; at most two arrows are shown.
- Indicator space remains reserved while inactive, preventing layout movement.
- The starting order, Shows followed by Fav., is displayed.

Career header:
- Two-line header with a larger centered title.
- Early: first appearance ascending.
- Recent: latest appearance descending.

Popularity header:
- Two-line header with a larger centered title.
- Shows, Span, and Fav., all descending.
- Header controls broadly correspond spatially to the values below.

Character / Franchise / Role header:
- Character and Franchise are separate alphabetical controls with ascending and descending directions.
- Character is left-aligned.
- Franchise is centered geometrically in the full Character-column width.
- Role occupies a compact right-hand mini-column.
- Role filtering and ordering use a conventional dropdown button.

Role filtering and ordering:
- Independent checkboxes for Main, Mixed, and Supporting.
- Any combination can be shown or hidden.
- The header summarizes the active filter state.
- Radio controls provide Main-first and Supporting-first orderings.
- Clicking Role toggles the same ordering and remains synchronized with the radio controls.

Column widths:
- Firefox first calculates natural widths from the complete table.
- Initial widths are then frozen.
- Role filtering does not resize the columns.
- Popularity and Career content are positioned consistently inside their assigned cells.

========================================
DATE HANDLING
========================================

Display policy:
- TV entries with a valid seasonal period display MAL's seasonal form, such as Spring 2024.
- Non-TV entries with a known year and month display abbreviated month and year, such as Feb 2027.
  - An unknown day does not prevent this compact display.
- Unexpected or insufficient information displays the raw hidden date as YYYY-MM-DD.
  - Unknown components remain explicitly visible as 00, for example 2027-00-00.

Chronological comparison policy:
- Complete dates are used directly.
- Incomplete past dates use their earliest possible interpretation.
- Incomplete current or future dates use their latest possible interpretation.
- An incomplete date is considered past only when its entire possible range is already in the past.
- Entries without a known year are excluded from chronological comparisons.
- Undated entries remain available to non-chronological processing such as franchise candidate generation.
- Defensive console tests validated the intended behavior.

Date regression cases:
- Narrator, Hyakushou Kizoku:
  - Missing displayed period with hidden October 2026 date.
  - Expected: Oct 2026.
- The One Piece, Mayumi Tanaka:
  - ONA; displayed period 2027; hidden date 20270200.
  - Expected: Feb 2027.
- Blade & Bastard, Saori Hayami:
  - Hidden date 20270000.
  - Expected fallback: 2027-00-00.
- Sumeragi, Subaru, X.
- Aqua, Amamiya Sora.


========================================
MAIN/SUPPORTING CLASSIFICATION
========================================

Problem:
- MAL gives each appearance a Main or Supporting label, but a voice actor can play the same character in both capacities across different entries.
- A single role-level label is needed for the table, sorting/filtering, and career summary.

Implemented approach:
- Parsing reads the .spaceit_pad text in the character cell and requires exactly "Main" or "Supporting", raising a parse error otherwise (sources/content.js:524-538).
- classifyCharacter(appearances) validates that every appearance has one of those two types (sources/content.js:1163-1170)
- The classifier tests two things:
  1. Is there a "Promotion" to Main status late in the history of the character? Then the classifier returns "Main".
  2. If not, is the minority type "just noise", or is it a significant fraction of the total career? If it's just noise, the majority type applies, but if it's significant, the classifier returns "Mixed".
- Promotion is detected as follow:
  - dated appearances are sorted chronologically
  - from the first Main appearance onward, mainRatio is the fraction of Main appearances 
  - "Main" requires at least 3 Main appearances overall,a mainRatio >= 1/2 in the later slice, and a mainRatio >= 15% in the overall role.
- Noise is detected as follow: minority type <= 2 OR <= 25% of overal role
- The resulting classification is stored on each grouped role and used as follow:
  - role.classification (role-level): summary counts and % Main (sources/content.js:2177-2201), Role checkboxes/radio ordering and sorting (sources/content.js:1779-1857, sources/content.js:2819-2820).
  - appearance.roleType (entry-level) remains used for: leading long-running Supporting exclusion in filterCareerStartAppearances and firstMainRole / timeToFirstMain (sources/content.js:1976-1989, sources/content.js:878).

Validation:
- The Role summary line is covered by automated Node tests (testing/content.test.js:114-136).
- Classification drives the Role filtering/ordering states and career-start behavior verified against saved desktop MAL pages.

========================================
FRANCHISE DETECTION
========================================

Problem:
- Repeated character appearances do not share one consistent anime-title string: movies, sequels, specials, spin-offs, and CMs extend or modify the source title.
- A single title cannot represent the character's franchise, while a longest-common-prefix heuristic breaks on punctuation, subtitles, and cross-branch titles such as Fate/ or .hack//.

Implemented approach:
- Single-appearance roles use their full entry title directly.
- Titles are tokenized into alphanumeric words and individual punctuation tokens (sources/content.js:1175-1186), preserving character offsets so original casing and formatting can be recovered at the end (sources/content.js:1707-1734).
- Candidate generation collects every shared contiguous token sequence of length ≥ 1 across title pairs that contains at least one alphanumeric token (sources/content.js:1188-1275).
- Candidates are scored by match coverage, average starting token position, and character length; candidates matching fewer than 40% of appearances are discarded (sources/content.js:1295-1434).
- Final selection is a sequence of duels:
- Independent candidates favor the one appearing earlier in the title; ties use a bonus for matching the earliest dated appearance, then initial rank (coverage, length) (sources/content.js:1465-1497).
- Nested candidates score exact title matches (+2), coverage difference, alphanumeric-token count difference, and earliest-appearance bonus (+1), falling back to initial rank (sources/content.js:1500-1583).
- Desktop passes the chronological comparator and enables the earliest-appearance bonus; mobile passes its appearance comparator with that bonus disabled because the mobile DOM lacks chronological metadata (sources/content.js:701-702, sources/content.js:746-748).

Known limitations:
- Dangling stop words or instance qualifiers can survive into the label.
- Unusual title relationships such as .hack//G.U. and cross-branch Fate/ labels can produce imperfect labels.
- Trailing punctuation remains a review item.
- Mobile franchise detection is weaker on difficult cases without chronological metadata.

Validation:
- Franchise benchmark cases for Fate/, One Piece, Precure, Trinity Seven, K:, Nanatsu no Taizai, and Love Live! are kept in testing/franchise-detection-benchmark.txt.
- Detection runs through the VM-loaded content.js Node test suite; no external dependencies or build step.

========================================
CAREER-START ACCURACY (V1.4.5)
========================================

Problem:
- MAL dates voice-acting credits using the anime entry's start date, not the date when the actor or character joined.
- Long-running unsplit entries can therefore make a recent performer appear to have started decades earlier.
- A pure gap heuristic was investigated and rejected as the primary mechanism:
  - A sample of actors with enough data showed average gaps between consecutive distinct roles generally measured in months.
  - Two to three years is more plausible, but multiple misleading long-running entries can cluster and evade a simple consecutive-gap rule.
- A one-time inventory using Jikan was attempted, but api.jikan.moe was unreachable from the user's environment.

Implemented approach:
- Hard-coded 91 problematic long-running MAL anime IDs in content.js.
- Filtering applies only to leading chronological Supporting appearances in that set; it stops at the first non-matching appearance.
- The set contains:
  - 82 TV entries with at least one MAL staff/voice-actor credit.
  - 9 selected non-TV entries: Ginga Eiyuu Densetsu (OVA), Crayon Shin-chan Specials (Special), Doraemon (2005) Specials (TV Special), Super Dragon Ball Heroes (ONA), and five ONAs above 370 episodes.
  - Ling Jian Zun 4th Season, all CMs, and all PVs were excluded during non-TV selection.
- Non-TV discovery used the offline anime-offline-database snapshot before any MAL request:
  - 346 non-TV candidates in the report pool.
  - 46 rejected from snapshot data alone.
  - 300 remaining entries fetched once each for both metadata and staff/voice-actor presence.
  - 82 qualified under the unchanged non-type criteria; 41 had staff or voice-actor credits.
- If all dated appearances are filtered out, the earliest date is retained for display and marked uncertain with an explanatory title.
- Career gaps over 12 months are detected between consecutive reliable roles after filtering and shown as an anomaly summary line.
- If the career starts with a CM or PV followed by a gap over 12 months, the summary adds a note that the starting date is uncertain.

Known limitation:
- the current implementation skips filtered long-running credits completely rather than using their end dates or mid-points; this remains a low-priority heuristic refinement.

Validation:
- Node built-in test runner suite: 23 passing tests; no dependencies or build step.
- content.js is loaded unchanged into a VM context with stub DOM and console objects.
- Covers hardcoded-set membership, prefix filtering, role-type constraints, uncertain fallback, gap detection, summary rendering, CM/PV notes, and regressions.
- Non-TV inventory, combined cache, CSV, and Markdown report were produced without altering TV inventory outputs or caches.

========================================
My List filters interaction (v1.5)
========================================

My List behavior:
- Respond when the user applies MAL's My List filtering.
- Treat MAL's filtered result as entry-level visibility information.
- Hide a grouped role when none of its appearances match.
- Display a grouped role normally when all appearances match.
- Keep a role visible when only some appearances match.
- Provisionally retain all appearances in the expanded list.
- Visually distinguish appearances that do not match the filter.
- Preserve current enhanced sorting, Role filtering, and expanded/collapsed state.

Appearance-list redesign:
- Add or reproduce MAL list-status badges where practical.
- Reuse MAL's Airing / Not Yet Aired badge-status.
- Distinguish matching and filtered-out appearances.
- Show matching/total counts.
- Determine whether matching entries should be shown first while preserving useful internal ordering.

Career-summary improvements:
- Add total role/appearance count alongside the existing distinct grouped-role count.
- Handle the corner case where the actor has no Main role at all.


========================================
OPEN TODOs
========================================

Medium priority:
- [ ] Evaluate average appearances per season summaries.
  - Consider average appearances per MAL anime season for:
    - Whole career.
    - Last X years, with the time window still undecided.
    - Peak period, with period length and calculation method still undecided.
- [ ] Consider public AMO publication.
- [ ] More sophisticated long-list interaction beyond the V1.5 redesign, if practical use demonstrates a need. Potentially hi-jack/re-use MAL's native sort menu.

Bug / edge case:
- Revisit preserving trailing punctuation in franchise labels.
  - Likely unaffected: Re:Zero, Fate/Zero, Fate/Grand Order.
  - Potentially affected: cross-branch Fate/ labels and exact .hack// results.
- Accepted franchise-detection limitations:
  - Dangling stop words or instance qualifiers.
  - Unusual title relationships such as .hack//G.U.
- Mobile franchise detection remains weaker in difficult cases because the mobile DOM lacks chronological metadata.
- Continue monitoring incomplete-date behavior as MAL updates unreleased entries.
- Improve the career-start date heuristic for long-running series.
  - Current V1.4.5 behavior completely skips filtered leading Supporting credits.
  - Consider counting such credits using the series end date when that end date falls before the next appearance.
  - Consider using the series mid-point as an expected-date heuristic, accepting that it requires an end date and is less conservative than the end-date rule.
- Revisit Main/Supporting classification for Mixed roles. Maybe consider a second-pass after the current rules?? :
  - Supporting / Total > 0.75: Supporting.
  - Main / Total > 0.5: Main.
  - Otherwise retain Mixed.

Low priority:
- [ ] Investigate cross-device sorting-indicator spacing differences.
  - Likely causes: inherited font metrics, browser zoom, OS scaling, theme rules, or font fallback.
- [ ] Reuse MAL styling more closely where a specific improvement justifies the work.
- [ ] Expand automated test coverage beyond the current career-start and rendering tests.


========================================
(INDEFINITELY) DEFERRED IDEAS
========================================

- Anime Staff Positions processing, particularly repeated Theme Song Performance credits.

========================================
DROPPED IDEAS
========================================

- Name-based MAL People lookup.
- Entry portraits.
- Further development of the standalone HTML parser.