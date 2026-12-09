# design.md — bysierralee.com

The design system for Sierra Lee's portfolio — built with Astro + Tailwind, hosted on Webflow Cloud, moving into Source at its Feb 1, 2027 GA (§9). One rule above all: **every page must feel like her brand moodboards** — the same system as the @bysierralee Instagram grid, at website scale. If a screen could not sit next to her grid and look made by the same hand, it is off-brand.

Brand in one line: **lifting heavy & living intentionally.** Embody: strong, trustworthy, supportive. Highest self: sophisticated, fit, polished, clean, capable, kind, no-nonsense, confident.

## Working prototype note (December 2026)

The homepage on `main` is an experiment for design review, not the approved
launch design. For this pass, use tactile editorial luxury as the starting
point: quieter surfaces, assertive type, and one obvious path into the Closet.
Pearl and black leopard can appear in original photography rather than defining
the layout. Keep cobalt for the main action. The tonal closet-door study is
temporary; the interactive sphere is not shown on this version. No new outfit
imagery is implied or shipped.

Review locally with `npm ci`, `npm run build`, and `npm run preview`. Choose the
final look and confirm image and webfont rights before deploying to Webflow Cloud.
This pass does not alter the hosting configuration.

---

## 1. Color tokens

- **`--blue` — `#1A66FB`.** Primary. Royal/cobalt blue. Headlines, rules, links, key surfaces.
- **`--pink` — `#F72585`.** Rationed. Barbie pink is for truly special accents only — and the kiss 💋, its signature appearance. Blue does the everyday accent work; pink shows up rarely, on purpose. Never a background wash.
- **`--black` — `#000000`.** Ink and grounding surfaces.
- **`--white` — `#FFFFFF`.** Text on dark, and breathing room. The base is `--night`, not white.

Derived tints (the only washes allowed — always derived from the brand colors, never a new hue):

- **`--blue-10` — `rgba(26,102,251,.1)`.** Tint wash behind BODY sections (use sparingly).
- **`--blue-35` — `rgba(26,102,251,.35)`.** Highlighter sweeps on dark (the 10% tint disappears on black).
- **`--pink-10` — `rgba(247,37,133,.1)`.** Tint wash for a single statement moment.

Dark base (the atmosphere layer — set by Sierra, Dec 3, 2026: dark-mode blacks that move into blue, matching the leopard's coloring; no warm layer):

- **`--night` — `#05070D`.** The base. Blue-black — every page sits on it.
- **`--night-2` — `#0A1020`.** Raised surfaces: cards, tiles, the rail backdrop.
- **`--blue-deep` — `#0B2A6B`.** The gradient stop: black moves into blue through this. Glows, bands, the closet entrance.
- **`--ink-80` — `rgba(255,255,255,.82)`.** Secondary text on dark.
- **`--ink-60` — `rgba(255,255,255,.6)`.** Captions, metadata on dark.
- **`--line` — `rgba(255,255,255,.14)`.** Hairlines, card borders on dark.

**Color rules**
- ≤3 brand colors per view + 1 statement piece.
- **Blue is the workhorse accent — use it a lot. Pink is rationed:** if pink appears more than once in a view, one of them is wrong. Its home is the kiss 💋 and the rare truly-special moment.
- Passing contrast pairs on the dark base: white on `--night`, white on blue, blue on `--night` (large text and UI only), **pink on black** (large/bold only). Body text is white; never set body text in blue or pink.
- Leopard print counts as black for color-budget purposes.

## 2. Typography

- **`--font-display` — TAN Nimbus.** Display headlines, the big editorial moments, page titles. Non-caps, as the brand uses it.
- **`--font-sans` — League Spartan.** Everything else: body, UI, captions, buttons. Weights 400 / 500 / 600 / 700.
- **`--font-sign` — Permanent Marker.** Sign-offs only ("Believe it until you become it"), one per page at most. Never body text. Site-only substitution (Sierra, Dec 3, 2026): Permanent Marker replaces the brand's Holiday script on the website.

Type scale (fluid, `clamp`):

- **`--text-hero`** — `clamp(3.5rem, 12vw, 9rem)`, line-height 0.95. Home hero only.
- **`--text-display`** — `clamp(2.5rem, 7vw, 5rem)`, line-height 1.0. Page titles (TAN Nimbus).
- **`--text-h2`** — `clamp(1.75rem, 4vw, 2.75rem)`, line-height 1.05. Section heads.
- **`--text-h3`** — `1.25rem`, line-height 1.2. Card titles, League Spartan 600.
- **`--text-body`** — `1.0625rem`, line-height 1.6. Body copy, League Spartan 400.
- **`--text-small`** — `0.875rem`, line-height 1.5. Captions, metadata, League Spartan 500.
- **`--text-button`** — `1rem`, line-height 1. Buttons, League Spartan 600, letter-spacing `0.02em`.

Font status: TAN Nimbus — **in hand** (Sierra supplied the TTF Dec 3, 2026; converted to WOFF2, in the repo at `public/fonts/TAN-Nimbus.woff2`). League Spartan and Permanent Marker are Google Fonts, self-hosted via fontsource — no third-party font CDN at runtime. Fallback while loading: display → `Georgia, serif`.

## 3. Texture & pattern — editorial loud

This site is **loud the editorial way**: scale, confidence, and wit — giant type, full-bleed color, the leopard at full size. Loud never means decorated; it means nothing on the page is apologizing for being there.

- **Leopard:** official tile `leopard-black-pattern-tile.webp` (1024×1024, black on transparent, medium contrast). It runs at statement scale: the closet entrance, full section bands, the 404 — full-bleed where it lands. Never behind body text (headlines may sit on it), never recolored.
- **Doodle stickers (Sierra, Dec 3, 2026):** hand-drawn doodles — stars, arrows, squiggles, circles, sparkles, little crowns — rendered as **stickers: blue fill with a white outline** (the sticker cut-line), slightly rotated, stuck onto the dark pages like someone decorated them by hand. One consistent drawn set (a single SVG doodle family, drawn once and reused — never clip-art mix). A handful per page, never behind text. Stickers are part of the movable set in §5: visitors can pick them up and move them. **The pink kiss 💋 is a sticker too** — it signs off pages, and it's where pink lives (§1).
- **Giant words as graphics:** oversized TAN Nimbus words are a design device, not just headlines — a single huge word behind or beside a photo, a word cropped by the viewport edge, rotated marginalia. Every page gets at least one moment at display scale, not only the home hero.
- **No publishing metaphors (Sierra, Dec 3, 2026):** no volumes, no issue stamps, no folios, no drop caps, no masthead conceit. She is not shipping a magazine. The loud comes from scale and color, not from pretending the site is a publication. (If she ever ships workout plans or products, that world can get its own framing then — parked, not planned.)
- **Full blue fields:** whole sections on `--blue` with white type as loud breaks between the dark — blue is the workhorse, used at scale, not in dabs.
- **Highlighter mark:** a blue sweep behind a single word or short phrase, slightly rotated, edges rough. One or two per page, on words that carry the sentence. (Pink highlighter counts as the view's one pink — see §1.)
- **Wit in the labels:** the TONIC lesson — physical, playful, specific. The closet is labeled like a boutique, fits carry her own names for them ("Capital P Glute Day"), the 404 knows it's a 404.
- **Photo treatment:** real photos only, full-frame. Full-body photos are never cropped. No text on personal photos. Photos run big — edge to edge where the layout allows.

### Atmosphere — dark, moving into blue (her call, Dec 3, 2026)

The site's temperature is the leopard's: **dark-mode blacks that shade into blue**. The warm minimal layer from her home boards (cream, sand, light wood) was tried and rejected for the site — it stays her home taste, not the portfolio's. Rules:

- Every page sits on `--night`; surfaces rise through `--night-2` and move into `--blue-deep` and `--blue` at the moments that matter (the sphere, the closet entrance, statement bands). Black is the field; blue is the light in it.
- The leopard tile is native here — on the dark base it reads as texture inside the black, the way it does in her profile art.
- Photography direction: golden-hour and evening light, polished everyday details (slicked hair, jewelry, nails) — the elevated daily uniform, not occasion-only glamour. Photos carry the life; the frame stays dark.
- The mindset thread of her boards is the copy's backbone: *act like the person you want to become; follow the plan, not the mood.* That is the sphere's line and the site's posture, stated in her own pinned words' spirit.

## 4. Space & layout — responsive to every screen she owns

Base unit `8px`; spacing tokens `--space-1: 8px` … `--space-12: 96px`. Radius `--radius: 20px` on cards/tiles (chunky bento feel), `--radius-full` on pills/buttons. One soft shadow only — `0 12px 40px rgba(0,0,0,.12)` — the sphere is the exception; its presence is the effect.

**Device map (design and test at every band):**

- **Smallest phone — 320–430px.** The floor. Nothing essential may require more than 320px.
- **Large phone / Duo single screen — 431–767px.** A Surface Duo pane (≈540px) lives here.
- **Tablet / Duo spanned — 768–1113px.** Duo spanned ≈1114px: two panes + hinge — **nothing important sits under the hinge**; use the viewport-segment media features when spanned.
- **Laptop — 1024–1440px.** The design's home band; the small-laptop check is a quality gate.
- **Wide — 1441–1920px.** Content max grows to `1440px`.
- **Extra wide — 1921px+.** Content stays capped; the extra room goes to the giant words, full-bleed blue fields, and leopard bands — never to longer text lines.

**Global rules:** text column never exceeds `680px` (~70ch) at any width; type is fluid (`clamp`, §2) at every band; touch targets ≥44px; photos ship in responsive sizes; the sphere sizes in `vmin` so it behaves on a phone, a Duo pane, and a monitor alike.

**Layout signatures per page, per band:**

- **Home** — *Phone:* stacked: full-bleed photo, giant headline overlapping it, sphere below at ~70vmin, blue CTA under. *Duo/tablet:* two planes — photo one side, headline the other; spanned Duo keeps the sphere inside one pane. *Laptop:* the full three planes (photo, headline, sphere). *Extra wide:* headline at its 9rem cap, planes spread, leopard band full-bleed beneath the fold.
- **Story** — *Phone:* single column, chapter photos full-bleed between chapters, giant chapter word at viewport scale. *Laptop+:* text column offset left, the chapter's giant word filling the right space. *Extra wide:* column unchanged; the word and blue fields take the room.
- **Links** — bento folders: 2 columns on phones, 3 on tablet/Duo, 4 on laptop, up to 6 on extra wide with tile size capped — more tiles, never bigger tiles.
- **Resume** — one calm column at every size, blue hairline rules, the pink highlighter on the current role as its single pink. On extra wide the column stays put and her name runs giant beside it. **Print rule:** the resume prints light (white background, black text) even though the site is dark — resumes get printed.
- **Closet** — *Phone:* the rail is a horizontal scroll-snap — one piece at a time, flip through. *Tablet+:* rails become grids per section. *Duo spanned (and the fitting room, phase 2):* pieces in one pane, the composed fit in the other — the hinge is the seam between rail and mirror. *Extra wide:* full sections visible without scrolling.

## 5. Motion — the site is alive

The site notices the visitor. The sphere is the signature, but aliveness is ambient, everywhere (Sierra, Dec 3, 2026):

- **The signature:** the "Believe it until you become it" sphere on Home — draggable, pushable, gentle physics. Mobile: degrades to drag/sway.
- **Cursor-reactive background:** the blue light in the dark moves with the cursor — the background gradient leans toward where the pointer is, so the room feels lit by the visitor. On touch devices it follows scroll and tilt of the page instead.
- **Things can be picked up:** play elements only — the sphere, stickers, chips — can be grabbed and moved around, and they stay where they're dropped for the rest of the visit. **Buttons are never movable** (Sierra, Dec 3, 2026): actions stay exactly where the visitor expects them.
- **Reels-style scrolling:** the experiential pages (Home, Story chapters, the Closet) are full-viewport scenes that **snap** into place as you scroll — one scene per screen, like scrolling through Reels. The utility pages (Links, Resume) scroll freely and keep their fun **minimal**: a sticker or two, tile lifts, the cursor light at low intensity — alive, but restrained, because they're for finding things fast.
- Micro-interactions: highlighter draw-in on scroll, closet rails filling on scroll, tile hover = lift + shadow.
- Timing: entrances `600ms cubic-bezier(.22,1,.36,1)`; hovers `200ms ease`. Nothing bounces except the sphere.
- **`prefers-reduced-motion` is mandatory:** every animation ships with a calm static equivalent — snapping becomes plain scrolling, movable things rest, the background light holds still. No exceptions.

## 6. Components

- **Primary button:** blue fill, white text, pill. One per view.
- **Secondary button:** black fill, white text — or white fill, black text, `--line` border.
- **Pink button:** exists only for a genuinely special action (the fitting-room reveal, when it ships). If a button feels ordinary, it's blue.
- **Folder tile (Links/bento):** `--night-2` or blue surface, `--radius`, soft shadow, TAN Nimbus label, opens like a folder (slight rotate/lift on hover).
- **Rail item (Closet):** garment on a clean background, name in League Spartan 600, brand in `--text-small` `--ink-60`. Click → item view (front/back, details, fits it appears in).
- **Fit card (Closet runway):** full-frame photo of the complete fit on Sierra, name, pieces listed on open.
- **Rule:** `1px` blue hairline — the Resume's organizing device.
- **Sign-off block:** Permanent Marker, blue by default, once per page max, always the same words: *Believe it until you become it.* The kiss 💋 is where pink lives.
- **Sticker:** a doodle from the §3 set — blue fill, white outline, slight rotation, soft shadow. Movable (§5). The kiss sticker is the pink exception and belongs to sign-offs.

## 7. The Closet (one feature — browsing, runway, and fitting room together)

- **Entrance:** rails fill on scroll ("scroll to fill the rails") — matte black rails on the dark base, lit in blue; empty rail → her wardrobe hangs there.
- **Sections:** by occasion — Gym, Work, Date Night, Leisure — and by piece type. Sections are CMS collections (Pieces / Fits / Sections) so the rail updates without a rebuild.
- **The rail:** garments hang in a row per section. **Swipe (or drag) to flip through the pieces; click/tap one to pull it out** — it comes off the rail toward you into its item view (front/back/detail, the fits it appears in).
- **Full fits:** a runway strip of complete outfits on Sierra, cycling.
- **The fitting room (phase 2, same Closet):** pick pieces across sections, compose a fit, see it rendered on Sierra. The Closet is not complete without it — it ships second for build order, not as a separate feature.
- **Save this look (phase 2, Sierra, Dec 3, 2026):** every fit gets a "Save this look" action, and a **Your saved looks** shelf in the Closet collects a visitor's favorite fits in one place. Saved in the visitor's browser — no account, no sign-up wall.
- Item photography: pieces shot clean (flat or on hanger, plain background) so rail and fitting-room renders stay consistent.

## 8. Voice in the interface

- **Speak to the person reading it** (Sierra, Dec 3, 2026): the site talks *to* the visitor, the way her brand documentation does — second person, direct address. The visitor is "you"; in her own story Sierra is "I," never "she," in site copy. The copy is about the reader's reinvention as much as hers: *water your own garden* is an instruction to them, not a slogan about her.
- Microcopy is Sierra's voice: warm underneath, bold and playful on the surface, confident, supportive, a little cheeky. No corporate language, no guru phrases, no hustle words, no generic clichés, no swearing.
- Buttons say what happens ("See the fits", "Open the closet"). Never "Submit."
- The 404 wears leopard and tells you she'll be right back.

## 9. Implementation — Astro + Tailwind (build stack, set Dec 3, 2026)

The site is built as Sierra's own app in her GitHub repository with **Astro + Tailwind**, hosted on **Webflow Cloud** (which deploys Astro apps from GitHub at a root custom domain), then brought into Source when it GAs (Feb 1, 2027). Astro is a stack Source explicitly supports, and these tokens carry over unchanged. Build within Webflow Cloud's constraints: Astro 5+, Node 22+, npm only, edge runtime, and never set Astro's `base` in config — Cloud injects the mount path at build time.

- Define every token above as CSS custom properties in the global stylesheet; mirror the colors, fonts, spacing, and radius into the Tailwind theme so utilities and raw CSS never disagree.
- Fonts: self-host every webfont (TAN Nimbus as a WOFF2 file; League Spartan and Permanent Marker via fontsource) — no third-party font CDN at runtime.
- Leopard tile and photos ship as optimized WebP, sized to their slots.
- The sphere is a self-contained component with a `prefers-reduced-motion` static fallback; isolate it so the Source migration moves it as one piece.
- Closet data (Pieces / Fits / Sections) lives in content collections with the fields in §7, so it ports to the Source CMS without remodeling.

## 10. Quality bars (nothing is done until these pass)

- Checked at every band of the §4 device map — smallest phone, Duo (single and spanned), small laptop, extra wide — every page.
- Contrast per §1; keyboard navigation works; alt text on every photo; reduced-motion per §5.
- Performance: photos optimized (WebP, sized to their slot); the sphere must not jank a mid-range phone — if it does, it ships in its lighter form.
- SEO/AEO: real titles and descriptions, OG image per page, structured data — her own site should prove her day job.
