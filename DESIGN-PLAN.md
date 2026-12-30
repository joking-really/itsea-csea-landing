# DESIGN-PLAN: ITSEA / CSEA Cohort 001 (`redesign-v2`)

Architectural and engineering blueprint for `builder`. All design tokens live in [tokens.css](file:///e:/ITSE%20latest%20landing%20page/redesign-v2/css/tokens.css), base rules in [base.css](file:///e:/ITSE%20latest%20landing%20page/redesign-v2/css/base.css), mentor data in [mentors.json](file:///e:/ITSE%20latest%20landing%20page/redesign-v2/assets/data/mentors.json), and narrative/emotion rules in [BRIEF.md](file:///e:/ITSE%20latest%20landing%20page/redesign-v2/BRIEF.md).

---

## 1. Environment, Theme Deal & Palette Reconciliation

- **Scroll-Craft `doctor.mjs`:** Ready (Node `v22.14.0`, Chrome present, ffmpeg/libwebp present). Optional warnings only: `playwright-core` not installed locally inside build folder (needed only if running `verify.mjs` there), `KIE_AI_API_KEY` unset (not needed: 100% real local photography used), registry file not yet created in cwd (`FINGERPRINTS.md` lives cleanly inside `redesign-v2/`).
- **Engine vendored untouched:** `vendor/scrollcraft.js` and `vendor/scrollcraft.css` copied straight from `scroll-craft/engine/`. Do **not** edit either file. Override tokens and progressive-enhancement rules strictly inside `css/tokens.css` and `css/base.css`.
- **Hallmark `theme.mjs deal` (`genre: editorial`):** Dealt 3 themes (seed `minimal-light-paper-editorial-itsea-650c·161fe4d7·2026-12-30·r0`):
  1. **Werkstatt** (rejected: mid-grey putty ground breaks `#F6F4EF` alabaster mandate, loud Bauhaus red/yellow/blue primary boxes clash with warm documentary portraits, all-caps Jost feels like an art school).
  2. **Specimen** (rejected: Bodoni Moda razor hairlines compete with the bold serif ITSEA wordmark, cool ink-blue clashes with warm walnut/espresso campus photography).
  3. **Editorial — CHOSEN (1/3)** (best match: warm white uncoated stock harmonizes directly with `#F6F4EF` alabaster, printed dark ink aligns with `#111412`, Bricolage Grotesque condensed 800 contrasts decisively against the serif ITSEA wordmark, Source Serif 4 delivers calm reading legibility, square `0px` corners + heavy `4px` ink rule over `1px` hairlines eliminate box-clutter, and the printer's green hue ~157 connects organically to the original obsidian-green `#0A110E` brand mark!).
- **Palette reconciliation (user `#F6F4EF` / `#111412` + real photo warm alabaster/walnut palette):**
  - `--color-paper`: `oklch(96.73% 0.0070 88.6)` (`#F6F4EF`)
  - `--color-paper-2`: `oklch(93.16% 0.0128 86.8)` (`#ECE8DF`)
  - `--color-paper-3`: `oklch(89.82% 0.0170 88.0)` (`#E2DDD1`)
  - `--color-ink`: `oklch(18.71% 0.0062 156.6)` (`#111412`, **16.87:1** on paper)
  - `--color-ink-2`: `oklch(28.09% 0.0069 145.4)` (`#272A27`, **13.21:1** on paper)
  - `--color-muted`: `oklch(43.46% 0.0115 93.7)` (`#53514A`, **7.23:1** on paper, **6.50:1** on paper-2, **5.86:1** on paper-3)
  - `--color-rule`: `oklch(85.52% 0.0172 88.0)` (`#D4CFC3`)
  - `--color-rule-2`: `oklch(58.40% 0.0175 86.5)` (`#807B70`, **3.83:1** edge contrast on paper, **3.45:1** on paper-2)
  - `--color-accent`: `oklch(42.33% 0.0880 157.0)` (`#185C3A`, printer's forest green, **7.26:1** on paper, **6.53:1** on paper-2, in-gamut sRGB, echoes `#0A110E` ITSEA upload hue! Strictly restrained under 5% of any viewport.)
  - `--color-accent-on-dark`: `oklch(76.30% 0.1138 157.9)` (`#6EC896`, **9.15:1** on `#111412`)
  - `--color-ink-muted`: `oklch(76.69% 0.0160 90.3)` (`#B7B3A8`, **8.85:1** on `#111412`)
  - `--color-danger`: `oklch(43.43% 0.1295 31.3)` (`#8A2D1F`, **6.94:1** on paper-2 — used exclusively for the struck-out feature dump indicator inside the Pitch Desk)
- **Typography (2 families, 3 weights total — satisfies Hallmark F19):**
  - Display: `"Bricolage Grotesque"` **800**, `font-variation-settings: "wdth" 75, "opsz" 96`, sentence case, roman, `tabular-nums lining-nums`.
  - Labels, nav, buttons, captions, table heads: `"Bricolage Grotesque"` **500**, `font-variation-settings: "wdth" 100, "opsz" 12`, sentence case, untracked.
  - Body, standfirsts, italic quotes: `"Source Serif 4"` **400** (and true italic for quotes only, never inside headings!).
  - Google Fonts `<link>` (exact Editorial spec):
    `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,500..800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400&display=swap`

---

## 2. Grammar Choice (Why Chaptered Editorial Won Over the Other 7)

**Chosen grammar:** **Chaptered editorial** (hard-cut paper bands `#F6F4EF` / `#ECE8DF` / `#111412`, square printed rules, updating chapter folio, running serif prose, zero `drift` gradients, zero `spotlight`, zero `magnet`, zero `scrub` video).

**Why the other 7 lost:**
1. **Filmic one-shot:** Forbids visible chapter sequence, jump links, and hard ground cuts. Prospective students and HR partners need immediate jump access to Mentors, Curriculum, and Fees.
2. **Live surface:** Bans marketing chrome, photography, and display headings. Wastes 37 real mentor portraits and reads as software SaaS rather than a mentor-led academy.
3. **Continuous world:** Requires `worldflight` canvas/video travel with zero sections. Incompatible with `<702px` real photography and a searchable 37-mentor directory.
4. **Typographic poster:** Bans photography. Throws away the strongest trust asset ITSEA owns (37 photographed executives across 7 countries).
5. **Gallery / catalog:** Bans persuasion and a single hero claim. This page must honestly convert applicants to Cohort 001, not just display objects neutrally.
6. **Split stage:** Forces a permanent 50/50 comparison down the whole page and bans `pan`. Crushes a 37-mentor archive and 8-module syllabus.
7. **Rhythmic cutlist:** Streetwear/festival pulse that bans `pin` and `dwell`. Clashes with PTUT x P@SHA institutional credibility and breaks the Pitch Desk peak.

**Two explicit, brief-earned adaptations inside Chaptered editorial:**
1. **Hero media column:** Strictly asymmetric left-aligned cover (zero centred hero copy, media never bleeds under type), with real mentor portraits in a dedicated right-hand architectural depth frame using restrained `parallax` planes so `hero-depth.md` and the user's dimensional hero requirement are satisfied cleanly.
2. **Sticky 64px masthead with live folio:** Holds the pure vector `itsea-wordmark-dark-ink.svg`, a quiet live updating chapter indicator (`Cover`, `The gap`, `Faculty`, `Directory`, `Pitch desk`, `Campus`, `Syllabus`, `Fees`), 3 direct jump links (`Mentors`, `Curriculum`, `Fees`), and 1 square primary button (`Apply for Cohort 001`).

---

## 3. Bespoke Signature Move: The 20-Second Pitch Desk (Act 5, Peak)

Not a kit parameter change, not a card swap, not a fake terminal or dashboard. It is a real, operable **editorial sales-engineering workbench** running actual Cohort 001 teaching scripts from `research/local-facts.md` (clearly labeled *"Practice scenario from Cohort 001"*):

- **Scenario Toggle (2 real buttons inside square hairline track):**
  - `Cinema booking app` (default)
  - `11 pm Lahore boutique`
- **4 Scroll-Driven + Click-Steppable Beats** (reads `--sc-p` on the pinned `3.2vh` act, OR lets the user click step buttons `1`–`4` directly to jump smoothly / inspect without scrolling!):
  1. **Beat 1 (p 0.00–0.24) · Feature dump:** Shows the weak opening crossed out in `--color-danger` strike rule.
     - *Cinema:* "We have a seat map, dashboard, and live reports." (Buyer reaction: * Polite nod. Checks phone.*)
     - *Boutique:* "Our WhatsApp bot uses GPT with automated workflows." (Buyer reaction: *Too technical. No sale lost?*)
  2. **Beat 2 (p 0.25–0.49) · Diagnostic question:** Asks what happens in real life before pitching tech.
     - *Cinema:* "What happens to seats booked online when nobody pays before showtime?"
     - *Boutique:* "What happens when a customer asks for a size check at 11 pm after closing?"
  3. **Beat 3 (p 0.50–0.74) · Outcome pitch:** Exact 20-second line starting with "I help".
     - *Cinema:* "I help you sell seats before the film starts, by releasing unpaid holds automatically."
     - *Boutique:* "We answer one size check at 11 pm and capture the order before morning."
  4. **Beat 4 (p 0.75–1.00) · Price objection turn & proof close:** Buyer pushes back on price; never discount blindly.
     - *Cinema:* Buyer: *"Someone else quoted half."* Reply: *"How long do they hold an unpaid seat?"*
     - *Boutique:* Offer a **7-night trial** and **count saved orders** (illustrative practice scenario).
- **Right-Side Live Ledger (Ruled Hairline Column):** Tracks the 4 real Cohort 001 curriculum pillars checking off solidly in `--color-accent` (`Know the buyer`, `Solve a real problem`, `Prove the value`, `Win the deal`) plus a subtle horizontal scroll-playhead progress bar in pure CSS (`transform: scaleX(...)` driven by `--sc-p`).
- **Accessibility / Mobile / No-JS / Reduced Motion:**
  - Under `prefers-reduced-motion: reduce`, `< 900px` viewport, or `html:not(.sc-js)`: Act 5 unpins cleanly into a compact 2-column or stacked 4-row readable script sequence with working scenario tabs (all 4 beats visible at full contrast, zero hidden text!).
  - Zero fake metrics, zero invented revenue gains, zero traffic-light OS chrome (Gate 47a), zero nested cards (Gate 4).

---

## 4. Hero Architecture (1280x800, 1440x900, 1920x1080)

- **Height:** `min-height: calc(100svh - var(--nav-height));` capped so the entire hero fits completely above the fold at `1280x800` (`height: 736px` under `64px` masthead) AND fills `1440x900` (`836px`) cleanly with content centred within `44a`/`79` limits (max `160px` bottom breathing room) and capped container centered at `1920x1080` (`44d`). Use `dvh`/`svh` ONLY — **never `vh`** (Gate 6a).
- **Masthead (`64px`, sticky top: 0, z-index 300):**
  - Left: `<a href="#top" aria-label="ITSEA home">` wrapping `<img src="assets/brand/itsea-wordmark-dark-ink.svg" alt="ITSEA" width="126" height="35">` (pure vector SVG, crisp `#111412` on `#F6F4EF`).
  - Center-left (desktop ≥ 1024px): Live running chapter folio `<span id="chapter-folio" aria-live="polite">Cohort 001 prospectus</span>` (sentence case, untracked, `14px`, `--color-muted`).
  - Right: 3 concise links (`Mentors`, `Curriculum`, `Fees` — `white-space: nowrap`) + 1 quiet action link/button (`Apply for Cohort 001`, slightly quieter than hero primary if using outlined nav style so there is strictly **one filled primary recipe** visible in the hero viewport, OR keep one filled primary style consistent per F4!). Mobile `< 900px`: wordmark + compact `Menu` button opening clean accessible drawer (Esc, click outside, focus return) + direct apply link inside drawer.
- **Left Column (`5fr` on desktop):** STRICTLY ≤ 4 text elements before/with actions, zero eyebrow, zero scroll cue, zero `01 / 06` counter:
  1. `h1` (6 words, 32 chars, `clamp(2.8rem, 4.9vw, 5.2rem)`, `line-height: 0.96`, single weight `800`, single colour `--color-ink`, **NO** italic accented word): **`Learn tech sales from the table.`**
  2. One sentence lede (12 words, `--text-lead`, `--color-ink-2`): **`Four weeks at PTUT Lahore with thirty-seven practicing IT sales mentors.`**
  3. Action row (1 primary filled + 1 quiet underlined secondary link, no glued arrow):
     - Primary button: **`Apply for Cohort 001`** → `https://astc.ptut.edu.pk/admissions` (`target="_blank" rel="noopener noreferrer"`)
     - Secondary link: **`Explore mentors`** → `#mentors`
  4. Compact cover rule (`border-top: 1px solid var(--color-rule)`): exact Cohort 001 pricing and launch date on one clean tabular hairline strip (NOT separate big hero cards!):
     - `Admission` **PKR 7,500** | `Tuition` **PKR 130,000** | `Total` **PKR 137,500** | `Starts` **11 Jan 2027**
- **Right Column (`7fr` on desktop) — 4-Plane Dimensional Depth Stack (`parallax`):**
  All layers use `transform: translate3d(...)` driven by scroll progress on the hero (`prefers-reduced-motion` locks static depth!). **Zero `<702px` stretched photos! Zero posters! Zero badges/pills overlaid on photos!**
  - **Plane 0 (Back, rate `-0.35`):** Crisp architectural hairline rule frame (`border: 1px solid var(--color-rule)` over subtle `--color-paper-2` linen field, strictly an architectural drawing grid plate — zero gradients, zero blobs).
  - **Plane 1 (Mid-far, rate `-0.18`):** Two native-capped studio portraits in square hairline frames sitting offset left/upper-right behind the foreground subject:
    - Top-right: `assets/mentors/syed-rizwan-munawar.jpg` (`522x522`, rendered `~190px` square, subtle `circle-crop` frame handling — wait: its white corners blend seamlessly into `#F6F4EF` with `mix-blend-mode: multiply` OR crisp square inset `object-cover` inside `--color-paper` box! Verify visually in Chrome!).
    - Lower-left: `assets/mentors/meer-anwar.jpg` (`522x522`, rendered `~180px` square, crisp rectangular crop, `object-position: center 20%`).
  - **Plane 2 (Mid-near, rate `-0.08`):** `assets/mentors/mehmood-lodhi.jpg` (`365x411`, **strictly capped `≤ 220px` wide!** Cropped with `overflow: hidden` + slight `scale(1.12)` inside frame so the baked-in black rounded corner border disappears completely!).
  - **Plane 3 (Foreground subject, rate `0.00` to `+0.08`, anchored firmly at base floor line):** `assets/mentors/shabahat-bokhari.webp` (`800x1000` **RGBA studio cutout**, rendered `~360–440px` wide on desktop — **half** its native width, razor sharp!). Its transparent silhouette rises slightly over Plane 0 and Plane 1/2 edges, anchored cleanly to the bottom hairline rule of the hero stage so it NEVER floats awkwardly!
  - Bottom fade mask? NO fade hiding his shoulders — clip cleanly at the exact bottom `1px` architectural baseline rule (`--color-ink`), so `shabahat-bokhari` stands grounded like a magazine cover portrait.
  - Caption strictly beneath the right column (`<figcaption>` in `13px`, `--color-muted`): `Cohort 001 faculty: Shabahat Bokhari, Mehmood Lodhi, Syed Rizwan Munawar, Meer Anwar.` (Names ONLY — accurate, zero overlays on images!)
  - **Mobile `< 900px` art direction:** Stack text cleanly first (compact `h1` at `clamp(2.2rem, 8.5vw, 3.1rem)` so it takes ≤ 2–3 lines!), actions immediately visible above fold, and right-hand depth stack collapses gracefully to a tight grounded `240px–280px` tall composition with `shabahat-bokhari.webp` centered and 2 crisp offset side portraits — **zero horizontal overflow**, **zero clipped heads**.

---

## 5. Mentors Showcase Architecture (All 37 Real Photographed Mentors)

Explicit user requirement: **promote the mentors heavily, clean & minimal, zero bloat.**

### Part A: Act 2 — Featured Verified Leaders (`pan` horizontal rail, `data-sc-span="2.4"`)
- **Opening Rail Block** (`~360px` wide): `h2` *"Thirty-seven mentors who carry real quotas."* + 1 line *"Verified executives across Pakistan, U.A.E, Malaysia, Canada, Qatar, Singapore, and Australia."*
- **8 Featured Portrait Plates** (all verified, exact roles from `mentors.json`, **zero unverified titles**!):
  1. **Shabahat Bokhari** (`800x1000` cutout, rendered `280px` wide on `--color-paper-2` backdrop — crisp!) — Founder and Chief AI Officer, Intellifyr · Global
  2. **Mehmood Lodhi** (`365x411`, rendered **`250px` max wide**, baked border cleanly cropped via inner `scale(1.13)`!) — Founder and Program Lead, ITSEA · Pakistan
  3. **Syed Rizwan Munawar** (`522x522`, rendered `260px` — use `border-radius: 50%` or crop slightly `scale(1.12)` inside square frame so white corners around circle don't show!) — Global Chief Strategy and Technology Officer, iTANZ Group · Malaysia
  4. **Meer Anwar** (`522x522`, rendered `260px`) — CEO and President, PixelPaddle · Canada
  5. **Javed Lodhi** (`522x522`, rendered `260px`) — Enterprise IT Sales and Solutions Leader (24+ yrs) · U.A.E
  6. **Ahsan Rasheed Khan** (`522x522`, rendered `260px`) — Chief Commercial Officer, Khazana Enterprise · Pakistan
  7. **Kashif Ahmed Saeed** (`522x522`, rendered `260px`) — Associate Director Sales, Awan Distribution · Pakistan
  8. **Zeeshan Ahmed Khan** (`522x522` RGBA PNG, rendered `260px`) — Director of Sales and Operations, Techtrix Systems · Pakistan
- **Closing Rail Block** (`~280px` wide): *"See all thirty-seven mentors below, filterable by country."* + anchor link `Jump to directory` → `#directory`.
- **Overflow verification check (mandatory for `pan`!):**
  - Width sum ≈ `360 + (8 × 296) + 280 + gaps(288) ≈ 3,296px`.
  - At `1440px`: overflow = **`+1,856px`** (healthy!). At `1920px`: overflow = **`+1,376px`** (healthy!).
  - Staggered subtle arrival from `--sc-p` (first plate always `opacity: 1`, remaining floor `0.6` under `prefers-reduced-motion: no-preference`).
  - Under `prefers-reduced-motion: reduce` / mobile: clean horizontal scroll-snap track (`overflow-x: auto`).

### Part B: Act 3 — Complete 37-Mentor Directory (`#directory`, `#ECE8DF` well)
- Driven live from `assets/data/mentors.json` via lightweight vanilla JS (`fetch` with inline `<noscript>` note or clean static fallback rendering in HTML so even with JS off the count & top mentors show!).
  - **Pro tip for JS-off & fast paint:** Builder should embed the 37 minimal mentor `<article>`/`<button>` items directly in semantic HTML (or hydrate cleanly with instant filter/search/dialog), so **`fetch` never fails on `file://` preview** AND **no-JS visitors still see all 37 mentors!** Better yet: inline the exact data array from `mentors.json` (or server-render all 37 tiles in HTML + read `data-*` attributes!) — works identically on `file://`, local HTTP, AND GitHub Pages/Cloudflare with zero CORS issues!
- **Controls Row (flat hairline bar, 48px matching control heights):**
  - Country filter tabs (`role="tablist"` / `aria-pressed` buttons, sentence case, untracked, single line with horizontal scroll on mobile): `All (37)`, `Pakistan (26)`, `Malaysia (3)`, `U.A.E (3)`, `Australia (1)`, `Canada (1)`, `Qatar (1)`, `Singapore (1)`, `Global (1)`.
  - Live search `<input type="search" aria-label="Search mentors by name, country, or company">` (`48px` tall, `border: 1px solid var(--color-rule-2)`).
  - Compact view switcher: `Portraits` | `Index list`.
- **Grid (`Portraits` default):** `5` columns desktop (`≥1180px`), `4` columns laptop (`≥900px`), `3` columns tablet (`≥640px`), `2` columns mobile (`<640px`).
  - **37 real mentors + 1 honest invitation tile ("Join as a mentor" → `mailto:mentor@itsea.net`) = 38 items total!**
  - **Zero orphan cell check (Hallmark F20):** `38 mod 5 = 3`, `38 mod 4 = 2`, `38 mod 3 = 2`, `38 mod 2 = 0`! **No single-item orphan row at ANY breakpoint!**
- **Strict Image Resolution & Mask Discipline:**
  - Directory thumbnail frame: **`76px × 76px`** square (`object-fit: cover; object-position: center 20%`). Even the smallest image (`usman-khan.jpg` `229x229`) is **3× native resolution above display size**!
  - `mehmood-lodhi.jpg`: apply `.mentor-img--clip-frame` (`transform: scale(1.13)` inside `overflow: hidden`) so baked black rounded border disappears.
  - `ahmed-hamdhan.png`: apply subtle light surface backdrop + `border-radius: 0` container framing clean circular cutout (or `object-fit: contain; background: var(--color-paper-3)`).
  - `syed-rizwan-munawar.jpg`: apply `transform: scale(1.14)` inside `overflow: hidden` (hides white corner triangles around blue-grey circle!).
  - `shabahat-bokhari.webp`: `object-fit: cover; object-position: center top; background: var(--color-paper-3)`.
  - `faisal-qamar.jpg`: casual tilted photo (`449x449`), keep strictly in directory (`76px` avatar), NOT featured rail, NOT merged with `#38 Faisal, Director, ITSEA`!
- **Card Content (minimal, zero clutter, zero prose wall):**
  - Thumbnail (`76×76`) + **Name** (`15px`, `500`) + **Country** (`13px`, `--color-muted`) + **Company only if verified** (`13px`, `--color-ink-2`, 1 line ellipsis — **omit completely if `null`!** Never print `"null"`, `"TBD"`, or unverified titles!).
  - Whole tile is a single semantic `<button type="button">` opening a native `<dialog>` **Mentor Profile Sheet**:
    - Larger portrait capped dynamically at `max-width: min(100%, <photo_width>px)` (e.g., `229px` max for Usman Khan, `298px` max for `298px` set, `340px` max for `522px`+!).
    - Name, Country (or `Global: UAE, Pakistan, ANZ, North America`), Cohort role (if present), verified Title & Company (if verified), clean Bio (if present, else *"Listed on the official ITSEA mentor roster. Open LinkedIn for current role and experience."*).
    - Verified outer-link LinkedIn anchor (`target="_blank" rel="noopener noreferrer"`) — omitted cleanly for **Raees Khan** (no LinkedIn URL on live site!).
    - Keyboard `Escape` + close button + backdrop click return focus cleanly to the triggering tile!

---

## 6. Complete Act-by-Act Scroll Score Table

**Total length target:** `~13.4vh` (right inside Scroll-Craft's `8–14vh` budget). **6 distinct device families:** `parallax`, `flow`, `count`, `pan`, `reveal`, `pin` — **zero adjacent duplicates, zero `scrub` video, zero `drift` gradients, zero `spotlight`, zero `magnet`!**

| Act | ID | Ground | Device Family | Span / Height | Text Anchor | Core Content & Word Cap |
|---|---|---|---|---|---|---|
| 0 | `#top` | `#F6F4EF` | `parallax` (4 depth planes) | `~1.0vh` (fits `1280×800`) | Left (`5fr`) + Right planes (`7fr`) | Vector wordmark, `h1` *"Learn tech sales from the table."*, 1-line lede, `Apply for Cohort 001` + `Explore mentors`, fee cover rule, layered portraits. (~42 words) |
| 1 | `#gap` | `#111412` | `flow` + `count` (entry tick) | `~0.85vh` | Left statement (`7 cols`) + Right figures (`5 cols`) | *"Fifty CVs. No proof."* (notes hypothetical example) + 4 verified counters: `37` mentors, `7` countries, `30` seats, `4` weeks. Honesty line: *First CSEA cohort. No graduating class yet.* (~65 words) |
| 2 | `#mentors` | `#F6F4EF` | `pan` (lateral rail) | `2.4vh` | Heading opens rail (left-flush) | 8 verified leader plates + jump-to-directory close plate. (~95 words spread across 3,296px width!) |
| 3 | `#directory` | `#ECE8DF` | `flow` + interactive filter | `~1.2vh` | Left head block + 12-col grid | All 37 photographed mentors + 1 mentor-invite tile (`38` total), country filters, live search, Portraits/Index toggle, native `<dialog>` profile modal. |
| 4 | `#breath` | `#F6F4EF` | `reveal` (`clip-path: up`) | `~0.8vh` | Right-anchored (`cols 5–12`) | **Authored Silence before Peak:** single serif sentence *"AI drafts the words. A person earns the trust."* + heavy ink rule + *"Your mentor plays the buyer."* (~26 words) |
| 5 | `#pitch-desk` | `#ECE8DF` | **`pin` (PEAK + Signature Move)** | **`3.2vh` (LARGEST)** | Split stage (`7 cols` script / `5 cols` ledger) | **20-Second Pitch Desk:** Cinema Booking App & 11 pm Lahore Boutique toggle, 4 scrub/click beats, 4-pillar live check ledger, `--sc-p` progress trace. |
| 6 | `#campus` | `#F6F4EF` | `reveal` (`clip-path: up` on plates) | `~1.0vh` | Left text (`5 cols`) + Right dual photo collage (`7 cols`) | Real documentary photos capped ≤ native (`ptut-campus-team.webp` `≤644px`, `uol-sales-process-session.webp` `≤700px`, `itsea-shield-presentation.webp` `≤420px`, `itsea-auditorium-speaker.webp` `≤260px`). Partner roles: ITSEA (Training Lead, founded 2020, Dubai HQ), PTUT (Host Campus), P@SHA (est. 1992, 2,250+ member companies). Honest 7-company interview caveat + prior awareness reach (`650+` / `30+` webinars before Cohort 001). |
| 7 | `#curriculum` | `#F6F4EF` (heavy 4px rule) | `flow` + interactive switcher/accordion | `~1.1vh` | Split head + 12-col ruled rows | Three Doors switcher (`Job`, `Startup`, `Freelancing`) + 8 expandable Module rows (`Module 01`–`08`, `Noor Retail` marked fictional case) + 7 target audiences (apply even before graduation) + schedule cadence (`4 weeks, 4 days/week, 16 sessions`, avoid unverified fixed weekday clock hours). |
| 8 | `#fees` | `#ECE8DF` | `count` (PKR total settle) + tabs/FAQ | `~1.1vh` | Left fees & countdown (`5 cols`) + Right scholarships (`7 cols`) | Tabular Fee Ledger (`PKR 7,500` + `PKR 130,000` = **`PKR 137,500`**; instalments/subsidies inquiry note, NO ISA claim!). Live countdown to `2027-01-11T09:00:00+05:00` (*"Cohort 001 is live"* once past). Scholarship switcher (`Women in Tech`, `P@SHA Members 40% off`, `Cybersecurity`, `Software House`, `System Integration`). Compact 6-item `<details>` FAQ below hairline. |
| 9 | `#apply` | `#111412` | `flow` (resolved colophon) | `~0.75vh` | Left wordmark/CTA (`6 cols`) + Right contacts (`6 cols`) | `itsea-wordmark-light-ink.svg`, *"Thirty seats. Eleven January."*, primary CTA `Apply for Cohort 001`, public HTTP-200 secondary links, named WhatsApp/phone/email desks, social row, Privacy Policy. |

*(Double-check adjacent devices: `parallax` → `flow+count` → `pan` → `flow` → `reveal` → `pin` → `reveal` → `flow` → `count` → `flow`! Wait: zero identical devices back to back! Double-check photo balance: only Act 6 is photo-led below the hero besides mentor portrait avatars, well under Hallmark Gate 83!)*

---

## 7. Complete Conversion, Links & Fact-Accuracy Map

### Allowed Live URLs (All HTTP 200 Verified 2026-12-30)
| Role | Label | Exact URL |
|---|---|---|
| **Primary CTA** (consistent everywhere!) | `Apply for Cohort 001` | `https://astc.ptut.edu.pk/admissions` |
| Backup public registration | `Backup registration form` | `https://forms.gle/dcUe3njVwUT7z2QM6` |
| Scholarship application | `Apply for scholarship` | `https://forms.gle/f5JaUoaG8yLPRkKS8` |
| Free career session | `Free career session` | `https://forms.gle/9hBDHZWwpW7j7SxP9` |
| Tech-Sales readiness quiz (20-question) | `Readiness assessment` | `https://forms.gle/2UkAimVDxdAX5b3w9` |
| Privacy Policy | `Privacy policy` | `https://itsea.net/Privacy-Policy/` |
| LinkedIn (`955 followers`) | `LinkedIn` | `https://www.linkedin.com/company/1itsea/` |
| YouTube | `YouTube` | `https://www.youtube.com/@ITSEA247` |
| Instagram | `Instagram` | `https://www.instagram.com/iitsea` |
| Facebook (note: plain HTTP 400 to bots, real link) | `Facebook` | `https://www.facebook.com/profile.php?id=61561378288161` |
| Partner sites | `PTUT` / `P@SHA` / `ITSEA` | `https://www.ptut.edu.pk` / `https://www.pasha.org.pk` / `https://www.itsea.net` |

### BANNED URLs (HTTP 401 — NEVER USE!)
- `https://forms.gle/faBuc1i6MUmaUzki9`
- `https://forms.gle/HUP3Rpnp1BuaL7tm7`
- `https://forms.gle/2oC26uNBCLZxTz9C9`
- `https://forms.gle/PY7T284SLZcGy2mz6`

### Direct Human Contact Desks (Copy-to-clipboard optional with silent confirmation or accessible button text)
- **Muneeb-ur-Rehman** (Training Coordinator): `+92-307-4475262` (`tel:+923074475262` & `https://wa.me/923074475262?text=I%20am%20interested%20in%20CSEA%20Cohort%20001%20at%20PTUT.`)
- **Raheen Fatima** (Training Coordinator): `+92-321-8878286` (`tel:+923218878286` & `https://wa.me/923218878286?text=I%20am%20interested%20in%20CSEA%20Cohort%20001%20at%20PTUT.`)
- **Khawar Mahmood** (P@SHA Member Services): `khawar@pasha.org.pk`
- **Training & Cohort Desk:** `training@itsea.net`
- **PTUT Campus Desk:** `astc@ptut.edu.pk`
- **Mentor Desk:** `mentor@itsea.net`

### Countdown Script Spec
- Target: `new Date('2027-01-11T09:00:00+05:00').getTime()`
- Render cleanly with `tabular-nums` (`12 days · 14 hours · 32 min` — **NO** middle dots! Use separate inline `<dl>`/`<span>` grid columns: `12` / `days`, `14` / `hours`, `32` / `minutes`!).
- If `remaining <= 0`: render crisp single line **`Cohort 001 is live`** and stop interval.

---

## 8. Strict Verification & Gate Checklist for `builder`

1. **Zero raw color or font literals** outside `css/tokens.css :root`. Zero `transition: all`. Zero width/height/top/left animations. Only `transform`, `opacity`, `clip-path`.
2. **Zero banned copy & punctuation:** No em dash (`—`), no en dash (`–`), no double hyphen (`--`) in copy, no middle-dot chains (`·`), no glued arrows (`→`, `↗`) on link/button text, no decorative status dots, no eyebrows, no tracked uppercase / small-caps labels at ≤ 15px, no buzzwords (`elevate`, `seamless`, `unleash`, `empower`, `next-gen`, `robust`, `world-class`), no single italic word inside a roman heading.
3. **Zero fake assets/claims:** No posters, flyers, or `maturity-model.png`. No HEC/Microsoft/Cisco/IBM/Fortinet/Oracle/Dell listed as academy partners. No job guarantee. No "pay after securing a job". No merged `#38 Faisal`. No fabricated mentor titles. No `1 block = PKR 2,500`. Note fictional status of `Noor Retail` and Pitch Desk practice scenarios. Note `650+` / `30+` as prior ITSEA awareness/webinars, not graduates.
4. **Progressive enhancement (`Gate 62`):** Put `<script>document.documentElement.classList.add('sc-js')</script>` inline in `<head>` BEFORE stylesheet render so `base.css` hides reveal targets ONLY when JS runs. Keep full page readable with JS disabled AND with `prefers-reduced-motion: reduce`.
5. **Responsive & fold safety:**
   - `1280×800`: Complete hero (wordmark, `h1`, lede, primary CTA, fee strip, hero portrait focal point) visible without scrolling!
   - `1440×900`: Container `1440px` (`64px` gutters = `1312px` content), balanced hero height, sticky masthead offset so `.sc-stage` sits cleanly below `64px` nav (`Gate 56`), no horizontal scroll.
   - `1920×1080`: Container stays capped at `1440px` centered with even gutters (`Gate 44d`).
   - `390×844` / `375×812`: Zero horizontal overflow (`overflow-x: clip` on `html` and `body`), readable stacked hero, unpinned Pitch Desk, zero clipped buttons/nav links, `38` mentor tiles cleanly `19×2` (no orphan!).
6. **Accessible controls:** Native `<dialog>` for mentor profiles, native `<details>` for FAQ and mobile/accordion fallback, `role="tablist"` / `aria-selected` / `aria-pressed` + keyboard arrow support on Pitch Desk scenario tabs & Country filters, `type="button"` on all non-submit buttons, `:focus-visible` instant outline (`outline-offset: 3px`), `rel="noopener noreferrer"` on all `_blank` links, `alt=""` on decorative frames and real concise `alt` on portrait/documentary images with explicit `width` and `height` pairs!
