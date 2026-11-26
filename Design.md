# HINDI SILA NUMERO — Design Spec

Final project for **PS 21: Wika, Panitikan, at Kultura sa Ilalim ng Batas Militar sa Pilipinas**
Author: Iesou T. Aguila · PS21 – X1

Visual reference (approved mockup): https://claude.ai/artifact/U3FWCPPimDgLciPvb7FQjv

---

## 1. Concept

**A mosquito-press pamphlet that is also a memorial.**

An interactive reader about every known victim of Martial Law (Sept 1972 – Feb 1986). A map of the Philippines plus a time slider. Each mark on the map is one person. Clicking it shows their name, age, work, and what happened to them.

Thesis, applied to every design decision: **names come before numbers.** The person is always the biggest thing on the screen. Statistics come second and always show their source.

The look comes from the underground "mosquito press" and the photocopied pamphlets of "xerox journalism": paper, black ink, photocopy grain, heavy condensed headlines, plain layout. **Typography and layout carry the whole design.**

---

## 2. Hard rules (do not break these)

1. **No AI-generated art.** No illustrations, silhouettes, icons-as-decoration, or generated images. Allowed visuals: type, layout, rules (lines), the map drawn from geographic data, and the grain texture.
2. **No italics** anywhere.
3. **No stamps, badges, or rotated labels.**
4. **No accent or contrast color.** No red, no colored strips, no tinted bands. Only the palette in §3.
5. **One font family only** (Archivo).
6. **No gradients, drop shadows, rounded corners, glows, or emoji.**
7. **Body text stays clean and readable.** Texture and roughness live in the background, never in the reading text.
8. **No invented facts.** Unverified content stays as a visible `[placeholder]`.
9. All site copy is in **Filipino**.

---

## 3. Color

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#EAE3D3` | Page background, text on ink blocks |
| `--ink` | `#1C1A17` | All text, rules, the map, buttons, ink blocks |
| `--muted` | `#5A544A` | Secondary text: datelines, captions, source lines |

That's the whole palette. The only "contrast" is **solid ink blocks** (full-width black sections with paper-colored text), used at most once per page.

Contrast: ink on paper and paper on ink are both above 12:1. Muted on paper is about 6:1, fine for small text.

---

## 4. Typography

**Family:** Archivo (Google Fonts, variable: `wdth 62..125`, `wght 400..900`)

```html
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap" rel="stylesheet">
```

| Role | Weight | Width (`font-stretch`) | Size | Line height | Case |
|---|---|---|---|---|---|
| Hero headline | 900 | 62% | `clamp(88px, 15vw, 232px)` | 0.86 | UPPERCASE |
| Big number (Datos) | 900 | 62% | `clamp(120px, 17vw, 248px)` | 0.82 | — |
| Date headline (Mapa) | 900 | 62% | `clamp(72px, 9vw, 128px)` | 0.9 | UPPERCASE |
| Victim name (story card) | 900 | 62% | `clamp(48px, 5.5vw, 76px)` | 0.95 | UPPERCASE |
| Page title (h1) | 900 | 62% | `clamp(64px, 8vw, 112px)` | 0.9 | UPPERCASE |
| Wordmark | 900 | 62% | 26px | 1 | UPPERCASE |
| Section heading (h2) | 800 | 100% | 28px | 1.2 | Sentence |
| Sub-heading (h3) | 700 | 100% | 22px | 1.3 | Sentence |
| Lead / large label | 600–700 | 100% | 20–28px | 1.3 | Sentence |
| Body | 400 | 100% | 17–19px | 1.55–1.6 | Sentence |
| Small / source line | 400 | 100% | 14–15px | 1.5 | Sentence |
| Dateline / eyebrow | 400–700 | 100% | 14px, `letter-spacing: 0.04–0.08em` | 1 | UPPERCASE |
| Buttons | 700 | 100% | 16–18px, `letter-spacing: 0.02–0.04em` | 1 | UPPERCASE |

Rules:
- Condensed (`62%`) is **only** for display: headlines, names, big numbers, dates.
- Body text max width ~52–60ch.
- No italics, ever. Emphasis = weight 700/800.

---

## 5. Layout system

- **Container:** `max-width: 1280px; margin: 0 auto; padding-inline: clamp(20px, 4vw, 48px)`.
- **Rules (lines) are the main structural device:**
  - Heavy rule: `4px solid var(--ink)`. Opens a major section, sits under the header.
  - Thin rule: `1px solid var(--ink)`. Separates items inside a section and the dateline row.
- **Grids:** `repeat(auto-fit, minmax(min(100%, 320–360px), 1fr))` so everything stacks on phones.
- **Vertical rhythm:** sections use 32–120px padding. Generous space, no cards and no boxes around content.
- **Responsive:** every multi-column layout collapses to one column. The navigation wraps.

### Grain texture
One full-page overlay per page, `pointer-events: none`, `mix-blend-mode: multiply`, about 0.5 opacity:

```html
<svg aria-hidden="true" class="grain">
  <filter id="grain">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/>
    <feColorMatrix values="0 0 0 0 0.11  0 0 0 0 0.10  0 0 0 0 0.09  0 0 0 0.28 0"/>
  </filter>
  <rect width="100%" height="100%" filter="url(#grain)"/>
</svg>
```
```css
.grain { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; mix-blend-mode: multiply; opacity: .5; z-index: 10; }
```
Optional upgrade: replace it with a scan of real paper (Iesou's own scan). Never use a stock texture.

---

## 6. Global components

### Header (every page)
- Left: wordmark **HINDI SILA NUMERO** (link to home).
- Right: nav links **Pambungad · Mapa · Datos · Mag-ambag · Sanggunian · Tungkol**. 16px/500.
- Current page: `text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px`. All others are plain.
- Bottom border: heavy rule.

### Dateline (home page only, under the header)
Three items spread across one row, 14px muted uppercase, thin rule below:
`BLG. 01` · `SETYEMBRE 1972 – PEBRERO 1986` · `ISANG INTERAKTIBONG BABASAHIN`

### Buttons
- **Primary:** ink fill, paper text, no border radius, min-height 52px, horizontal padding 28px, uppercase 700. Arrow `→` allowed at the end.
- **Secondary (on ink blocks):** transparent, `2px solid var(--paper)`, paper text.
- Touch targets ≥ 44px.

### Footer
One row, muted 15px: course name on the left, author on the right.

---

## 7. Pages

### 7.1 Pambungad (home)

1. Header + dateline.
2. **Hero:** `HINDI SILA<br>NUMERO.` (hero size). Under it, a 2-column grid:
   - The left column is intentionally left empty (the subtext was removed).
   - Right: body text and the primary button.
   - Copy: *"Isang babasahin tungkol sa bawat kilalang biktima ng Batas Militar. Galawin ang panahon sa mapa, pindutin ang isang marka, at kilalanin sila nang isa-isa."*
   - Button: **BUKSAN ANG MAPA →** (to Mapa)
3. **Paano basahin.** Heavy rule on top, label `PAANO BASAHIN` (14px/700 uppercase), then 3 columns divided by thin vertical rules. Each column has a condensed number (72px), an h3, and body text:
   - **01 · Galawin ang panahon.** Mula sa Proklamasyon Blg. 1081 hanggang EDSA. Lilitaw ang mga marka habang umuusad ang mga buwan.
   - **02 · Pindutin ang marka.** Bawat marka ay isang tao: ang kaniyang pangalan, edad, hanapbuhay, at ang nangyari sa kaniya.
   - **03 · Dagdagan ang talaan.** May alam kang kuwento na may ebidensya? Ipasa ito. Susuriin muna bago ilagay sa mapa.
4. **Ink block (full width):**
   - Big number **11,103** + *"ang kinilala ng estado bilang biktima."*
   - Right column, thin paper rule on top: *"Mula sa 75,730 na naghain ng claim sa Human Rights Victims' Claims Board. Sa mapang ito, [N] pa lamang ang may pangalan at kuwento."* `[N]` = live count of entries in the dataset.
   - Secondary button: **TUMULONG PUNAN ANG TALAAN →** (to Mag-ambag)
5. Footer (`id="tungkol"` for now).

### 7.2 Mapa (the core)

Two-column flex (`flex-wrap: wrap`). The map is on the left (max 560px wide), the reading column on the right. They stack on phones.

**Map**
- Philippines outline from geographic data, **filled solid ink**. No stroke, no labels, no basemap.
- Data: Natural Earth via `world-atlas` (`countries-50m.json`, id `608`) for the outline. Upgrade to province-level GeoJSON if needed. Projection: `d3.geoMercator().fitExtent(...)`.
- Keep the container's aspect ratio fixed (≈ 560:760) and position markers by percentage so it scales.
- Caption under the map (13px muted): *"Bawat parisukat ay isang tao."*

**Markers**
- **Paper-colored squares** on the ink map (like a Stolperstein: one person, one place).
- Default: 10×10px. Selected: 16×16px with a ring (`box-shadow: 0 0 0 3px ink, 0 0 0 5px paper`).
- Each marker is a real `<button>` with a 28×28px hit area and `aria-label="{pangalan}, {buwan taon}"`.
- A marker shows when `entry.monthIndex <= slider value`.
- Overlapping markers: nudge them apart slightly, or cluster them into one square with a count. Decide once the dataset grows.

**Reading column**
- Eyebrow: `IPINAPAKITA HANGGANG` (14px/700 muted, uppercase).
- **Date headline:** `ABRIL 1973` (date headline size, `aria-live="polite"`).
- Count line (18px): *"{n} na marka sa mapa hanggang sa buwang ito"*.
- **Story card** (heavy rule on top, no box):
  - Name: condensed 900, uppercase, the largest text in the card.
  - Meta (20px/600): `{edad} taong gulang · {hanapbuhay}`
  - When/where (16px muted): `{petsa} · {lugar}`
  - Biography (19px/1.6, max 56ch).
  - Sources (14px muted), thin rule above, linking to the Sanggunian entries.

**Timeline**
- Heavy rule on top. Row: **SIMULAN / IHINTO** primary button + hint *"Galawin ang guhit para baguhin ang panahon."*
- Range input, `min=0 max=161` (Sept 1972 = 0 … Feb 1986 = 161), one step per month.
  - Track: 4px ink. Thumb: an ink rectangle about 18×36px with a paper border and an ink outline. No circles.
  - `aria-label="Petsa"`, `aria-valuetext` = the date headline.
- Year ticks 1973–1986 under the track (13px/600), placed at `((year-1972)*12-8)/161`.
- **Notes row** (thin rule above, 14px, plain ink, no color, no bands):
  - At 0%: **SET. 1972**  Idineklara ang Batas Militar sa Proklamasyon Blg. 1081.
  - At 62.1% (Jan 1981): **ENE. 1981**  Opisyal na inalis, ngunit nagpatuloy ang pang-aabuso hanggang EDSA.
- Play: advance one month about every 140ms and stop at Feb 1986. Pressing play at the end restarts from 0.

Month names: ENERO, PEBRERO, MARSO, ABRIL, MAYO, HUNYO, HULYO, AGOSTO, SETYEMBRE, OKTUBRE, NOBYEMBRE, DISYEMBRE.

### 7.3 Datos

1. Intro grid: h1 `ANG MGA BILANG` + *"Hindi magkakapareho ang mga talaan. Iba-iba ang saklaw na panahon at paraan ng pagbilang. Kaya kasama ng bawat bilang ang pinagmulan nito."*
2. **One number per row.** The first row gets a heavy rule, the rest thin rules. 2-column grid: big number on the left; label (28px/700) and source line (15px muted + reference links) on the right.

| Number | Label | Source line | Refs |
|---|---|---|---|
| 70,000 | ang ikinulong | Amnesty International, 1972–1981. Ganito rin ang bilang na ginagamit ng mga historyador hanggang 1986. | [1] [2] |
| 34,000 | ang pinahirapan | Amnesty International, 1972–1981. Ang ibang talaan hanggang 1986 ay nagsasabing 35,000. | [1] [2] |
| 3,257 | ang pinatay | Bilang na binanggit ni Alfred McCoy. Higit 3,200 ayon sa Amnesty (1972–1981). May mga kritikong nagsasabing ang 3,257 ay sumasaklaw lamang sa 1975–1985. | [2] [1] [3] |
| 737 | ang nawala at hindi na natagpuan | Mga desaparecido, ayon sa talaang tinipon mula sa mga human rights monitor. | [4] |

3. **Ink block:** **11,103** + *"kinilala, mula sa 75,730 na naghain"*; right column: *"Human Rights Victims' Claims Board, sa ilalim ng R.A. 10368. Natapos ang operasyon nito noong Mayo 2018."* [5] [6] [7] + *"Sa mapang ito: [N] na may pangalan at kuwento."*

Reference markers are bold `[n]` links that go to the Sanggunian page.

Motion (optional): reveal each number as it scrolls into view with a plain opacity fade (300–400ms). No count-up animations.

### 7.4 Mag-ambag

Two columns: an intro on the left, the form on the right (heavy rule above the form).

- h1: `DAGDAGAN<br>ANG TALAAN`
- Intro: *"May alam kang biktima na wala pa sa mapa? Ibahagi ang kaniyang kuwento. Kailangan ng ebidensya, at susuriin muna ang bawat entry bago ilagay sa mapa."*
- Box with a thin rule on top: **Mga tanggap na ebidensya**. *"Lumang pahayagan, dokumento ng korte, sinumpaang salaysay, ulat ng human rights group, o pagkilala ng HRVCB o Bantayog ng mga Bayani."*

Form fields (labels 15px/700 above the inputs; inputs have a 2px ink border, transparent background, no radius, min-height 48px):
- Buong pangalan ng biktima *(placeholder: Juan dela Cruz)*
- Edad noon *(21)* · Hanapbuhay *(Magsasaka)*
- Lalawigan at bayan *(Kalinga, Tinglayan)* · Petsa ng pangyayari *(Abril 1980)*
- **Ano ang nangyari** (radio): Pinatay · Nawala · Pinahirapan · Ikinulong
- Ang kaniyang kuwento (textarea) *(Sino siya bago ang pangyayari? Ano ang kaniyang buhay, pamilya, at pinaglaban?)*
- Sanggunian o ebidensya *(Link, pamagat ng pahayagan, o numero ng dokumento)*
- **Ano ang ugnayan mo sa biktima** (radio): Kapamilya · May pahintulot ng pamilya · Mananaliksik
- Checkbox: *"Pinapayagan kong gamitin ang impormasyong ito ayon sa Data Privacy Act of 2012 (R.A. 10173). Hindi ilalathala ang aking pangalan o email."*
- Submit: **IPASA PARA SURIIN**

Backend: a **bare minimum**, since this isn't a technical course. Post the form to a form service (e.g. Formspree or a Google Form endpoint). Iesou reviews submissions by hand and adds approved ones to `data/victims.json`. Show a plain confirmation line after submitting: *"Natanggap. Susuriin ito bago ilagay sa mapa."*

### 7.5 Sanggunian

h1 `SANGGUNIAN` + intro: *"Lahat ng pinagkunan ng babasahing ito, nakaayos ayon sa bahagi ng site. Ang may markang [beripikahin] ay kailangan pang suriin bago ilathala."*

Sections, each with a heavy rule and a 3-column grid (h2 in the first column, list spanning two):
1. **Mga bilang:** refs [1]–[7] (see §10).
2. **Mga biktima:** a sub-list per victim, with the name as a condensed h3. Generate this from `victims.json`.
3. **Iba pang babasahin:** Ateneo Martial Law Museum; Ateneo Martial Law Museum and Library digital library.
4. **Kredito:** map data (Natural Earth, public domain, via world-atlas); type (Archivo, SIL Open Font License).

List items: `[n]` in bold (min-width 32px) + citation. Titles in weight 700 (**not italic**). Thin rule between items.

---

## 8. Motion

Slow and heavy, never playful.
- New markers: opacity 0 → 1 over 400ms, ease-out. No scaling, bouncing, or pulsing.
- Story card change: crossfade 200ms.
- Respect `prefers-reduced-motion`: no fades, the play speed stays the same.
- No parallax, no scroll-jacking, no cursor effects.

---

## 9. Data model — `data/victims.json`

```json
[
  {
    "id": "liliosa-hilao",
    "pangalan": "Liliosa Hilao",
    "edad": 21,
    "hanapbuhay": "Mag-aaral",
    "uri": ["pinatay", "pinahirapan"],
    "petsa": { "taon": 1973, "buwan": null, "araw": null },
    "lugar": { "lalawigan": "[beripikahin]", "bayan": "[beripikahin]", "lat": null, "lng": null },
    "talambuhay": "Mag-aaral ng Pamantasan ng Lungsod ng Maynila at kasamang patnugot ng Ang Hasik, ang pahayagan ng mga mag-aaral. Inaresto at pinahirapan hanggang mamatay noong 1973, ang unang detenidong pinatay sa ilalim ng Batas Militar.",
    "sanggunian": ["bantayog-hilao", "bulatlat-116556"],
    "beripikado": false
  }
]
```

- `uri`: any of `pinatay`, `nawala`, `pinahirapan`, `ikinulong`.
- `petsa`: allow partial dates. `monthIndex = (taon - 1972) * 12 + (buwan ?? 1) - 1 - 8`, clamped to 0–161. When only the year is known, place the marker at January of that year (or Sept for 1972) and show only the year in the card.
- `lugar.lat/lng`: required for a marker to appear. Entries without coordinates are listed but not mapped.
- `sanggunian`: ids that point to `data/sources.json` (`{ id, citation, url }`), used by both the card and the Sanggunian page.
- `beripikado`: only `true` entries are published.

---

## 10. Sources (current)

1. Amnesty International. (2018). Philippines: Anniversary of martial law (ASA 35/9139/2018). https://www.amnesty.org/en/wp-content/uploads/2021/05/ASA3591392018ENGLISH.pdf
2. McCoy, A. W. (1999). Closer than brothers: Manhood at the Philippine Military Academy. Yale University Press. **[verify page]**
3. The Manila Times. (2016, Abril 13). 3,257: Fact checking the Marcos killings, 1975–1985. https://www.manilatimes.net/3257-fact-checking-the-marcos-killings-1975-1985/255735/
4. **[NEEDS PRIMARY SOURCE]** The 737 disappeared figure.
5. Republic Act No. 10368. (2013). Human Rights Victims Reparation and Recognition Act of 2013.
6. Philippine Daily Inquirer. (2018). Final list of Marcos victims qualified for funds released. https://newsinfo.inquirer.net/988689/final-list-of-marcos-victims-qualified-for-funds-released
7. Commission on Human Rights. (2018). Statement of the CHR on the end of operations of the HRVCB. https://chr.gov.ph/2018/statements/press-statement/statement-of-the-chr-on-the-end-of-operations-of-the-hrvcb/
8. Bantayog ng mga Bayani. Wall of Remembrance. https://bantayogngmgabayani.org/bayani/
9. Bulatlat. [title to verify]. https://www.bulatlat.com/?p=116556
10. Ateneo Martial Law Museum. https://martiallawmuseum.ph
11. Ateneo Martial Law Museum and Library. https://library.martiallawmuseum.ph

Main data source for new entries: **Bantayog ng mga Bayani** biographies (they include place and date). Target 40–80 verified entries for launch.

---

## 11. Ethics

- No graphic imagery or graphic descriptions of torture. State what happened plainly.
- Don't publish details about living survivors without consent.
- Submissions must state the submitter's relationship to the victim and consent under the Data Privacy Act (R.A. 10173). Submitter names and emails are never published.
- No images of Marcos, the regime, or its symbols. The site is about the victims.
- Where sources disagree, show both with their time periods (see Datos).

---

## 12. Accessibility

- Real `<button>`, `<a href>`, and `<label>` + `<input>` elements everywhere.
- Map: `role="img" aria-label="Mapa ng Pilipinas"`. Markers are buttons with descriptive labels.
- The date headline is `aria-live="polite"`. The slider has `aria-valuetext`.
- Visible focus: a 2px outline in ink (on paper) or paper (on ink), offset 3–4px.
- `lang="tl"` on `<html>`.
- Grain overlay: `aria-hidden="true"`, `pointer-events: none`.

---

## 13. Tech stack

```
Vite + React (+ TypeScript, optional)
Tailwind CSS v4 — locked theme (see below)
React Router — 5 routes
d3-geo + topojson-client + world-atlas — map math only
JSON files — all content
Formspree (or a Google Form endpoint) — submissions
Netlify or Vercel — hosting
```

No Next.js, no backend, no database, no CMS, no UI kit (no shadcn, MUI, DaisyUI, etc.).

### Routes
| Path | Page |
|---|---|
| `/` | Pambungad |
| `/mapa` | Mapa |
| `/datos` | Datos |
| `/mag-ambag` | Mag-ambag |
| `/sanggunian` | Sanggunian |

`/tungkol` will come later. For now the nav item links to the footer anchor on `/`.

### Folder structure
```
src/
  main.tsx
  App.tsx              # router + layout (Header, Grain, Footer)
  index.css            # Tailwind import + @theme + @utility (below)
  components/
    Header.tsx
    Footer.tsx
    Grain.tsx
    Button.tsx         # primary | secondary (on ink)
    PhilippinesMap.tsx # SVG outline + marker buttons
    Timeline.tsx       # slider, ticks, notes row, play button
    StoryCard.tsx
    BigNumber.tsx      # Datos row
  pages/
    Pambungad.tsx  Mapa.tsx  Datos.tsx  MagAmbag.tsx  Sanggunian.tsx
  data/
    victims.json
    sources.json
  lib/
    months.ts          # month names, monthIndex <-> label
    geo.ts             # projection + path, computed once
```

### Tailwind: locked theme

The templated "AI website" look mostly comes from Tailwind's defaults. **Turn them off.** `src/index.css`:

```css
@import "tailwindcss";

@theme {
  /* Wipe default palettes: only these three colors exist */
  --color-*: initial;
  --color-paper: #EAE3D3;
  --color-ink: #1C1A17;
  --color-muted: #5A544A;

  /* One family */
  --font-*: initial;
  --font-sans: "Archivo", sans-serif;

  /* No rounded corners, no shadows */
  --radius-*: initial;
  --shadow-*: initial;
  --inset-shadow-*: initial;
  --drop-shadow-*: initial;
}

@layer base {
  html { background: var(--color-paper); color: var(--color-ink); }
  body { font-family: var(--font-sans); -webkit-font-smoothing: antialiased; }
  em, i { font-style: normal; }           /* rule: no italics */
}

/* Condensed display type: headlines, names, big numbers, dates */
@utility display {
  font-weight: 900;
  font-stretch: 62%;
  text-transform: uppercase;
  line-height: 0.9;
}

/* The two rule weights */
@utility rule-heavy { border-top: 4px solid var(--color-ink); }
@utility rule-thin  { border-top: 1px solid var(--color-ink); }

/* Content container */
@utility wrap {
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(20px, 4vw, 48px);
}
```

Load Archivo in `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap" rel="stylesheet">
```

### Tailwind: banned

Never use these, even where they'd be "nice":
- `rounded-*`, `shadow-*`, `ring-*` for decoration (focus rings are allowed, in ink or paper only)
- `bg-gradient-*`, `from-*`, `to-*`, `via-*`, `backdrop-blur-*`, `blur-*`
- `italic`
- Any default palette color (`gray-*`, `slate-*`, `zinc-*`, `blue-*`, `indigo-*`, `red-*`, etc.). They're wiped from the theme, so don't reintroduce them with arbitrary values like `bg-[#...]`.
- `animate-bounce`, `animate-pulse`, `animate-ping`, `hover:scale-*`, `hover:-translate-*`
- Card patterns: bordered boxes with padding + radius + shadow around content. Use rules (lines) and whitespace instead.
- Icon libraries (lucide, heroicons, etc.) as decoration. The only symbol allowed is the text arrow `→` on buttons.

### Map in React

- `lib/geo.ts`: load `world-atlas/countries-50m.json`, extract the feature with `id === "608"`, build `geoMercator().fitExtent([[20,20],[540,740]], ph)`, and export `pathD` (string) and `project([lng, lat]) → [x, y]`. Compute once at module load.
- `PhilippinesMap.tsx`: React renders `<svg viewBox="0 0 560 760"><path d={pathD} className="fill-ink"/></svg>`, plus absolutely positioned `<button>` markers at `left: x/560*100%`, `top: y/760*100%`. **D3 never touches the DOM.**
- State on the Mapa page: `cur` (0–161), `selectedId`, `playing`. Visible markers = `victims.filter(v => v.beripikado && v.lugar.lat && monthIndex(v) <= cur)`.

### Forms
`MagAmbag.tsx` sends a `fetch` POST to the Formspree endpoint (`VITE_FORM_ENDPOINT` in `.env`). Show the inline success line or a plain error line (*"Hindi naipasa. Subukan muli."*). No modal, no toast.

---

## 14. Open items

- [ ] Verify Liliosa Hilao's place, exact date, and sources.
- [ ] Find a primary source for 737, or remove that row.
- [ ] Verify the McCoy page number. Confirm the citation style the professor wants (APA or MLA).
- [ ] Build the dataset: 40–80 verified entries from Bantayog.
- [ ] Decide marker clustering once the dataset exists.
- [ ] Write the **Tungkol** page (method, sources, reflection tying the project to wika, panitikan, kultura).
- [ ] Optional: replace the code-made grain with a real paper scan.
