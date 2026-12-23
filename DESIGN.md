---
version: alpha
name: Pasaje A Vos
description: "Warm, adventurous and close — a travel community for creative women. The signature Instagram yellow is the page itself, and a deep plum carries text, buttons, hover and focus (the plum-night dark theme flips it: plum floor, yellow primary), and lilac, terracotta and olive give each section its own landscape color. Montserrat does all the talking, black and tightly set for headlines, regular and italic for warm body copy and captions. The public pages read as a travel journal — photos taped onto the yellow page, plum stickers, the seal and dove as stamps. Shapes are round and friendly (12px base, pill chips), paper is square-cornered, elevation stays soft."

colors:
  background: "var(--color-background)"
  foreground: "var(--color-foreground)"
  card: "var(--color-card)"
  card-foreground: "var(--color-card-foreground)"
  primary: "var(--color-primary)"
  primary-foreground: "var(--color-primary-foreground)"
  secondary: "var(--color-secondary)"
  secondary-foreground: "var(--color-secondary-foreground)"
  muted: "var(--color-muted)"
  muted-foreground: "var(--color-muted-foreground)"
  accent: "var(--color-accent)"
  accent-foreground: "var(--color-accent-foreground)"
  destructive: "var(--color-destructive)"
  destructive-foreground: "var(--color-destructive-foreground)"
  border: "var(--color-border)"
  input: "var(--color-input)"
  ring: "var(--color-ring)"
  brand-yellow-100: "var(--color-brand-yellow-100)"
  brand-yellow-400: "var(--color-brand-yellow-400)"
  brand-plum-900: "var(--color-brand-plum-900)"
  brand-plum-950: "var(--color-brand-plum-950)"
  brand-lilac-400: "var(--color-brand-lilac-400)"
  brand-terracotta-400: "var(--color-brand-terracotta-400)"

typography:
  heading-1:
    fontFamily: Montserrat
    fontSize: 6rem
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  heading-2:
    fontFamily: Montserrat
    fontSize: 4rem
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  subhead:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: 900
    lineHeight: 1.3
  title:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.3
  label:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.14em"
  body:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  caption-print:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.375
  caption:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.3

rounded:
  none: 0px
  sm: 8px
  md: 10px
  lg: 12px
  xl: 16px
  2xl: 16px
  full: 9999px

spacing:
  unit: 4px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "12px 32px"
  card:
    backgroundColor: "{colors.card}"
    borderColor: "{colors.border}"
    rounded: "{rounded.2xl}"
  tooltip:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.background}"
    rounded: "{rounded.xl}"
  taped-photo:
    backgroundColor: "{colors.brand-yellow-100}"
    textColor: "{colors.brand-plum-950}"
    rounded: "{rounded.none}"
    padding: "12px"
  sticker:
    backgroundColor: "{colors.brand-plum-900}"
    textColor: "{colors.brand-yellow-400}"
    rounded: "{rounded.full}"
    size: "112px"
  chip-outline:
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
  chip-filled:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
  day-tab:
    backgroundColor: "{colors.brand-plum-900}"
    textColor: "{colors.brand-yellow-400}"
    rounded: "{rounded.xl}"
    padding: "12px 20px 10px"
  day-tab-selected:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "{rounded.xl}"
    padding: "12px 20px 10px"
  stamp-sold-out:
    textColor: "{colors.destructive}"
    rounded: "{rounded.md}"
    padding: "4px 10px"
---

## Overview

**Creative North Star: "The Welcome-Kit Travel Journal"**

Pasaje A Vos — _"la aventura de ser quien viniste a ser"_ — designs transformative trips for creative women, fusing outdoor adventure and connection with nature with practical tools for personal and professional growth. The visual language comes straight from its Instagram carousel and trip decks: photos of women outdoors under a dark overlay, huge **bold Montserrat** headlines in the signature yellow, and full-bleed slides in plum, lilac, terracotta and olive — the colors of a sierra at sunset.

In the product UI that becomes: a **yellow** page (`{colors.background}`, `#FFF361`) with paler yellow cards, and a **deep plum** (`{colors.primary}` and `{colors.accent}`) for text, buttons, hover and focus. Lilac, terracotta and olive live as brand scales (`--color-brand-*`) for section backgrounds, illustrations and marketing moments.

The landing (`app/page.tsx`) turned that into a **travel journal**: real trip photos taped onto the yellow page as prints on pale mounts, washi tape in terracotta and lilac, round plum stickers, the seal and the dove as stamps, ordered like a trip already underway. Collage pieces build each section's composition; they are never sprinkled as ornament. It is deliberately not the travel-agency template (hero photo + package cards + price table).

Brand values (from the "Valores que nos identifican" post): _libertad, cercanía, transparencia, honestidad, calidad, autenticidad, valentía, espiritualidad, desarrollo personal_ — and a lot of networking. The UI should feel the same way: warm, honest, close, never corporate.

**Key Characteristics:**

- Yellow page (`var(--color-background)`) with paler yellow cards — the Instagram yellow is the base
- Deep plum `{colors.primary}` / `{colors.accent}` for text, actions, hover and focus
- A multi-hue brand palette (yellow, lilac, terracotta, olive) used as section/surface color, not as UI text color
- Montserrat for everything: Black with tight tracking for headlines, Regular for body, Italic for captions
- Round, friendly geometry: 12px base radius, pill chips; paper (prints, journal pages) stays square-cornered
- Travel-journal component language: taped prints, washi tape, plum stickers, seal and dove stamps
- Dark mode is "plum night": a plum-tinted floor with the signature yellow as the primary

## Colors

All values live in `app/globals.css`: primitives (`--color-base-*`, `--color-brand-*`, `--color-gray-*`, `--color-text-*`, …) and the semantic tokens that alias them. Light values are in `@theme`; dark overrides are in the `.dark` block. UI chrome and text use the semantic names; brand primitives are named directly only for section color fields and journal paper (see Section color fields).

Brand hexes were **inferred** from the Instagram posts and the Córdoba deck (vector fills cross-checked against the rendered slides), not taken from an official style guide. Replace them if Pasaje A Vos publishes exact values.

| Token                            | Light     | Dark      | Use                                    |
| -------------------------------- | --------- | --------- | -------------------------------------- |
| `background`                     | `#FFF361` | `#1B0E13` | Page floor                             |
| `card`                           | `#FEFCE2` | `#24141B` | Cards, popovers, dialogs               |
| `secondary` / `muted`            | `#FEF8AF` | `#351D27` | Secondary buttons, inputs, muted areas |
| `accent`                         | `#5A0528` | `#422430` | Hover/highlight states                 |
| `border` / `input`               | `#877D08` | `#502B3A` | Every structural line and input border |
| `foreground` / `card-foreground` | `#3D0019` | `#F9F7F6` | Headings and body                      |
| `muted-foreground`               | `#86093C` | `#C9BCB1` | Secondary copy, captions               |
| `primary` / `ring`               | `#5A0528` | `#FFF361` | Primary action, links, focus           |
| `primary-foreground`             | `#FFFFFF` | `#5A0528` | Text on primary                        |
| `destructive`                    | `#AF1D1D` | `#E55D5D` | Destructive actions/states             |

### Brand

- **Plum** (`--color-brand-plum-*`, brand `#5A0528` at 900, text plum `#3D0019` at 950): the anchor color — deck backgrounds, the primary action, the foreground text tone, stickers, day tabs and the closing field.
- **Yellow** (`--color-brand-yellow-*`, brand `#FFF361` at 400): the Instagram headline yellow and the light page background. Plum text on it passes (12.3:1); never use yellow as text on light surfaces. Yellow-100 (`#FEFCE2`) is the print mount and journal-page paper.
- **Lilac** (`--color-brand-lilac-*`, brand `#CC9DDB` at 400): the dove mark, the softer, spiritual slides and the days-journal field. Plum text on lilac passes (6.3:1).
- **Terracotta** (`--color-brand-terracotta-*`, brand `#E95E32` at 600) and **Olive** (`--color-brand-olive-*`, brand `#AA9F31` at 700): section/landscape colors. White text fails on both at normal size (3.4:1 and 2.7:1) — use plum/near-black text or keep them decorative. Terracotta text on the yellow page also fails (2.99:1) — use `--color-brand-terracotta-700` (5:1) if you need a brick-red text. Terracotta-400 (`#F0A68F`) carries the Audience band with plum-950 text.
- **Cream / Sand** (`--color-brand-cream` `#F2F1EB`, `--color-brand-sand` `#EDE1CF`): the deck's light pages; neutral relief surfaces next to the yellow.
- **Primary** (`{colors.primary}`) / **Primary Foreground** (`{colors.primary-foreground}`): plum with white text in light, yellow with plum text in dark.

### Surface

- **Background** (`{colors.background}` — `var(--color-background)`): Signature yellow page floor.
- **Card** (`{colors.card}` — `var(--color-card)`): Pale yellow `#FEFCE2` — a calmer plane on the yellow floor.
- **Secondary** / **Muted** (`{colors.secondary}` / `{colors.muted}`): Light yellow fill for secondary buttons, inputs and muted panels.
- **Accent** (`{colors.accent}`): Plum with white text for hover and highlighted options.
- **Border** / **Input** (`{colors.border}` / `{colors.input}`): Dark yellow `#877D08` (3.7:1 on the page, so input edges stay visible).

### Section color fields

Each landing section sits on one field, full bleed, with its content in the standard container:

| Section                                          | Field                                                              | Text                      |
| ------------------------------------------------ | ------------------------------------------------------------------ | ------------------------- |
| Hero, Place, Founders, Investment, header/footer | the yellow page (`{colors.background}`)                            | `{colors.foreground}`     |
| Audience ("Es 100% para vos si…")                | `{colors.brand-terracotta-400}`, 2px plum-950 rules top and bottom | `{colors.brand-plum-950}` |
| The five days journal                            | `{colors.brand-lilac-400}`                                         | `{colors.brand-plum-950}` |
| Closing call                                     | `{colors.brand-plum-900}`                                          | `dark`-scoped tokens      |

**The Dark Scope Rule.** On the plum closing field the `dark` class goes on the copy column only, so the semantic tokens flip locally (yellow primary button, light foreground) while the taped print beside it keeps its light paper. Never hand-pick inverted colors for a plum field; scope `dark`.

**The One Field Rule.** One field per section, and fields alternate with the yellow page; two colored fields never touch.

### Text

- **Foreground** (`{colors.foreground}`): The deck's text plum `#3D0019` — a near-black with a plum soul, not neutral.
- **Muted Foreground** (`{colors.muted-foreground}`): Plum 800 `#86093C` for secondary copy and captions.
- **Card / Secondary / Accent Foreground**: Same as `foreground`.

### Semantic

- **Destructive** / **Destructive Foreground**: Red `#AF1D1D` with white text (light), `#E55D5D` with near-black text (dark). Also the ink of the "Agotado" stamp.
- **Ring** (`{colors.ring}`): Focus ring, aliased to `primary`.
- Warning/success/info: muted scales in `app/globals.css` (`--color-warning-*`, `--color-success-*`, `--color-blue-*`, `--color-aqua-*`) kept from the boilerplate — the brand material defines none.

### Browser surfaces

The browser chrome carries the brand too (`app/globals.css`):

- `::selection` — `{colors.primary}` fill with `{colors.primary-foreground}` text.
- `scrollbar-color` — `{colors.primary}` thumb on a `{colors.background}` track.
- `scroll-padding-top: 5.5rem` on `html` so anchor jumps clear the sticky header; `scroll-behavior: smooth`, reset to `auto` under `prefers-reduced-motion: reduce`.

## Dark mode

- **Mechanism:** `next-themes` (`ThemeProvider` in `providers/theme-provider/`, `attribute="class"`, `defaultTheme="light"`: the yellow page is the default look, dark is opt-in via the toggle) toggles `.dark` on `<html>`. `ThemeToggle` (`components/theme-toggle/`) is the switch.
- **Status:** implemented. `app/globals.css` has `@custom-variant dark (&:where(.dark, .dark *))` and a `.dark` block ("plum night": hue 335°, sat 30% floor) redefining every semantic token, plus `color-scheme: dark`. The brand material has no dark palette — this one is derived from the deck's plum slides and the yellow-on-dark Instagram posts.
- **Rule:** theme by token, not by class. Components shouldn't need `dark:` variants — if something looks wrong in dark mode, fix the token in `.dark`. `dark:` is acceptable only for a one-off with no token (e.g. an illustration).
- **Local scope:** because `.dark` is a class, it can scope tokens to a subtree. The closing section uses it on its copy column (see The Dark Scope Rule).
- **Section fields are theme-invariant:** terracotta, lilac and plum fields and the yellow-100 paper are brand surfaces named by primitive; they read the same in either theme.
- **Elevation in dark:** shadows alone disappear on a dark floor — floating layers should add a subtle light 1px ring (e.g. `rgb(255 255 255 / 0.04–0.06)`) to separate from the page.

## Typography

### Font Family

**Montserrat** carries everything — it is the dominant family in the Córdoba deck (Bold, Regular, Bold Italic, Italic) and the typeface of the Instagram posts. Loaded with `next/font/google` (variable weight, normal + italic) as `--font-montserrat`; `--font-sans` is `Montserrat, ui-sans-serif, system-ui, sans-serif`. The hand-lettered **PASAJE A VOS** wordmark is a logo, not a font — never re-typeset it.

### Hierarchy

Combinations observed in the built landing and components (only what's actually used):

| Token                        | Classes                                                                        | Size                          | Weight     | Tracking | Use                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------ | ----------------------------- | ---------- | -------- | --------------------------------------------------------------------------------------------- |
| `{typography.heading-1}`     | `text-[clamp(3.25rem,8vw,6rem)] leading-[0.92] font-black tracking-[-0.04em]`  | 52px → 96px fluid             | 900        | −0.04em  | Page hero headline; the closing headline runs the same voice at `clamp(2.75rem,6.5vw,5.5rem)` |
| `{typography.heading-2}`     | `text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-black tracking-[-0.035em]` | 36px → 64px fluid             | 900        | −0.035em | Section headlines, `text-balance`                                                             |
| `{typography.subhead}`       | `text-xl font-black`                                                           | 20px                          | 900        | normal   | In-section headings (Incluye, Inversión, Valores)                                             |
| `{typography.title}`         | `text-lg font-bold`                                                            | 18px                          | 700        | normal   | Card/feature titles                                                                           |
| `{typography.label}`         | `text-sm font-semibold`                                                        | 14px                          | 600        | normal   | Small UI labels, fact chips (`sm:text-base`)                                                  |
| `{typography.label-caps}`    | `text-xs font-semibold tracking-[0.14em] uppercase`                            | 12px                          | 600        | 0.14em   | The "Día N" line inside a day tab only                                                        |
| `{typography.body}`          | `text-lg leading-relaxed`                                                      | 18px (`sm:text-xl` for leads) | 400        | normal   | Lead/body paragraphs, `max-w-[34rem]`–`[40rem]`                                               |
| `{typography.caption-print}` | `text-sm leading-snug italic sm:text-base`                                     | 14px → 16px                   | 400 italic | normal   | Captions under taped prints                                                                   |
| `{typography.caption}`       | `text-xs`                                                                      | 12px                          | 400        | normal   | Tooltip/badge microcopy                                                                       |

### Principles

- **Black headlines, tightly set.** Every headline is weight 900 with negative tracking (−0.03em to −0.04em) and sub-1 line height; the hero sets the scale and sections step down fluidly with `clamp()`.
- **Weight, not size, does most of the emphasis work** below the headlines — a 900 subhead next to 400 body at similar sizes reads as hierarchy without reaching for a bigger font size.
- **Bold words inside regular sentences** — key phrases go `font-extrabold` mid-sentence instead of changing color; italics carry asides, dates, captions and sign-offs.

**The No-Kicker Rule.** No eyebrow or kicker line above a headline — no small uppercase tagline, no section label. The headline opens the section on its own. Uppercase with wide tracking survives only as a functional label inside a control (the day tab's "Día N") and on the "Agotado" stamp; never whole sentences.

## Layout

### Spacing System

- **Base unit**: 4px (Tailwind's default scale) — confirmed token, no custom named spacing scale.
- **Section rhythm**: `py-24` (96px) on mobile, `lg:py-32` (128px) on desktop; the hero runs tighter at the top (`pt-12` / `lg:pt-16`).

### Grid & Container

- **Container**: `max-w-6xl` (72rem) centered, with a `px-5` (20px) gutter that grows to `sm:px-8` (32px). Section fields are full-bleed; the container sits inside them.
- **Columns**: content sections are single-column on mobile and an asymmetric two-column grid at `lg:` (e.g. `1.1fr_1fr`, `1.4fr_1fr`, `1fr_1.15fr`), with `gap-12`–`gap-16`. Copy measures cap at `max-w-[34rem]`–`[40rem]`.
- **Collage**: photo stacks are absolutely positioned inside a fixed-height relative box (hero: `h-[30rem]` / `sm:h-[36rem]`), with widths in percentages so the stack scales with the column.
- **Sticky aside**: a long photo column may pair with a `lg:sticky lg:top-28` copy column.

### Responsive Strategy

- Default Tailwind breakpoints, no custom overrides.
- `sm:` (640px) raises gutters, print padding and type steps; `lg:` (1024px) is where sections become two columns and the nav appears. Below `lg:` the header keeps only the lockup and the compact CTA.

**The Inside-the-Gutter Rule.** On mobile every collage element — tape, stickers, stamps, rotated prints — stays inside the 20px gutter (`left-4`, `right-3`, `right-0`); the negative offsets that let pieces hang past the edge (`sm:-right-6`, `sm:-left-4`) only start at `sm:`. `<main>` carries `overflow-x-clip` as the safety net, never as the fix.

## Elevation & Depth

| Level   | Treatment                                              | Use                                               |
| ------- | ------------------------------------------------------ | ------------------------------------------------- |
| 0       | Flat, no shadow                                        | Default page content                              |
| 1       | `shadow-sm`                                            | Resting cards                                     |
| 2       | `shadow-md`                                            | Card hover state (lifts on interaction)           |
| 3       | `shadow-lg`                                            | Floating action button (chat launcher)            |
| 4       | `shadow-xl` / `shadow-2xl`                             | Tooltips, popovers, modals, the chat widget panel |
| Inverse | `{colors.foreground}` fill, `{colors.background}` text | Tooltips (dark chip on light page)                |

Day-to-day section/card hierarchy still leans on the warm neutral ladder (background → card → border) before reaching for a shadow; shadows are reserved for things that float above the page (overlays, hover lifts, the FAB).

### Journal paper shadows

Paper pasted onto the journal casts a soft, plum-tinted drop — a long blur pulled down by a negative spread, never a hard offset:

- **Print** (`0 18px 36px -12px rgb(61 0 25 / 0.45)`): taped photos and photo strips.
- **Page** (`0 24px 48px -20px rgb(61 0 25 / 0.55)`; `0.6` on the plum note): journal pages — the price page, the day panel, the taped plum note.
- **Sticker** (`0 10px 24px -8px rgb(61 0 25 / 0.5)`): round plum stickers.

**The Paper Lift Rule.** Only paper objects (prints, pages, stickers) carry the journal shadows; text, chips, buttons and stamps sit flat on the page.

## Shapes

### Border Radius Scale

`--radius` is `0.75rem` (12px, "round"), matching the rounded photo frames and pill date chips in the deck. Tailwind's radius tokens derive from it:

| Token            | Value  | Use                                                                          |
| ---------------- | ------ | ---------------------------------------------------------------------------- |
| `{rounded.full}` | 9999px | Pills, fact/value chips, stickers, schedule dots, avatars, toggles           |
| `{rounded.2xl}`  | 16px   | Cards, feature tiles, modals, the day panel (`rounded-b-2xl rounded-tr-2xl`) |
| `{rounded.xl}`   | 16px   | Popovers, secondary tiles, day tabs (`rounded-t-xl`)                         |
| `{rounded.lg}`   | 12px   | Larger chrome (`--radius`)                                                   |
| `{rounded.md}`   | 10px   | Buttons, form inputs, the "Agotado" stamp                                    |
| `{rounded.sm}`   | 8px    | Fine details (`--radius` − 4px)                                              |
| `{rounded.none}` | 0px    | Taped prints, photo strips, journal pages                                    |

Buttons (`{rounded.md}`) stay a little tighter than the cards around them (`{rounded.2xl}`).

**The Square Paper Rule.** Prints and journal pages are cut paper: square corners, no border. Rounding belongs to UI (chips, buttons, tabs, cards) and to stickers.

**The Tilted Paper Rule.** Rotation lives only on the paper layer: prints (`±1°`–`6°`), tape, stickers (`±10°`–`12°`), stamps and the background sheet of a journal page. Headlines, running copy, chips and CTAs stay level. When a page tilts, rotate an `aria-hidden` backing sheet and keep its content upright on top (the price page and the plum note do this).

Rules inside journal pages are dashed 2px plum at 40% (`border-dashed border-brand-plum-900/40`); section and content dividers on the page are solid 2px `{colors.primary}`.

## Components

### Logo

The brand marks:

- **Lockup** — the hand-lettered uppercase "PASAJE A VOS" wordmark with "LA AVENTURA DE SER" above and "QUIEN VINISTE A SER" below in small, widely tracked caps. Header (`h-11` / `sm:h-12`) and footer (`h-14`).
- **Seal** — the dove inside a circle ringed by "PASAJE A VOS · LA AVENTURA DE SER QUIEN VINISTE A SER". Used as a stamp.
- **Dove mark** — a stylized dove/swallow in flight. Used as a stamp next to a heading.

**Files:** the official marks were extracted from the Córdoba deck as raster PNGs and recolored to plum: `public/brand/pasaje-a-vos-lockup.png` (1003×367), `public/brand/pasaje-a-vos-seal.png` (1807×1805), `public/brand/pasaje-a-vos-dove.png` (447×584). Use these files; never redraw the marks.

**App icons:** the color seal (yellow-green badge, terracotta dove, plum ring text; source `public/brand/pasaje-a-vos-seal-color.png`, supplied by the client, white background removed). Transparent in `app/favicon.ico` (16/32/48), `app/icon.png` (192) and `public/icon-192.png` / `icon-512.png`; on a plum ground where the platform needs an opaque icon: `app/apple-icon.png` (180) and `public/maskable-512.png` (seal inside the safe zone). **Pending:** official vector (SVG) files from Pasaje A Vos; regenerate the icons from them when they arrive. The unused boilerplate Spar files (`public/brand/spar-*.svg`, `public/brand/icon.svg`, `public/logo-mark.svg`) are still in the repo.

### Buttons

**`button-primary`**

- Fill `{colors.primary}`, label `{colors.primary-foreground}`, shape `{rounded.md}` (shadcn `Button` base chrome: `text-sm font-medium`, focus ring)
- Confirmed padding variants: `px-8 py-3` (standard CTA), `h-12` + `text-base` (larger hero CTA)
- On the landing the primary action (`PreRegisterLink`) is a `Button asChild` anchor at `font-bold` with a trailing arrow-up-right icon (external form); `lg` everywhere except the header's compact `default`.

**Secondary action** (`WhatsAppLink`): not a button — a semibold inline link with a 2px underline (`underline-offset-[6px]`, thickening to 3px on hover) and a leading message icon, placed beside the primary button.

### Cards

**`card`**

- Fill `{colors.card}`, 1px `{colors.border}` border, shape `{rounded.2xl}`
- Confirmed padding variants: `p-6`, `p-7`, `px-8 py-7`
- Hover state adds a `{colors.primary}`-tinted border and, on some tiles, lifts from `shadow-sm` to `shadow-md`

On public journal pages, content that would be a card becomes paper instead (a taped print or a journal page, below).

### Travel-journal pieces

The signature component language of the public pages (`app/_components/`). Collage pieces compose a section; never scatter them as ornament.

- **TapedPhoto** (`taped-photo`): a photo print on a pale `{colors.brand-yellow-100}` mount, `p-2.5 pb-3` (`sm:p-3`), square corners, the Print shadow, one strip of washi tape, and an optional italic `{typography.caption-print}` caption in plum-950 — short, lowercase, handwritten in feel ("fogón bajo las estrellas"). Rotation and placement come from the caller.
- **PhotoStrip**: the photo-booth variant — three `aspect-[3/4]` frames side by side (`gap-1.5`) on one mount, sharing a single caption and a centered tape.
- **WashiTape**: a decorative raster strip (`/trip/washi-terracotta.png`, `/trip/washi-lilac.png`) at 90% opacity, `w-24` / `sm:w-28`, pinned left (−18°), right (16°) or center (−2°). Only terracotta and lilac. `alt=""`; it holds paper, never text.
- **Stickers** (`sticker`): round `{colors.brand-plum-900}` discs with black-weight `{colors.brand-yellow-400}` type, two short lines ("Cupos / limitados"), `size-24`–`36`, tilted, with the Sticker shadow. A sticker is a fact, not a button.
- **Stamps**: the seal and the dove PNGs placed as stamps — rotated (`rotate-12`, `-rotate-6`), decorative (`alt=""`), overlapping a print's corner or sitting beside a heading.
- **"Agotado" stamp** (`stamp-sold-out`): a rubber-stamp mark for sold-out offers — 3px `{colors.destructive}` border and ink, `{rounded.md}`, black weight, `tracking-[0.12em]` uppercase, rotated −12°, beside the struck-through price.
- **Journal page**: a section of paper (the price page, the plum "#Hack" note) — an `aria-hidden` backing sheet in yellow-100 or plum-900 tilted ~1° with the Page shadow, washi tape at its top, content upright on top.
- **Fact and value chips** (`chip-outline`, `chip-filled`): `{rounded.full}` pills, `px-4 py-1.5`, semibold. Outline chips carry a 2px `{colors.primary}` border; filled chips are `{colors.primary}` with `{colors.primary-foreground}`. One filled chip may close an outline list as its emphasis.

**Settle motion.** Prints and journal pages carry the `.settle` class: they settle onto the page once as they scroll in (`translate: 0 2.5rem; scale: 0.94` → rest, `cubic-bezier(0.16, 1, 0.3, 1)`, `animation-timeline: view()`, `animation-range: entry 0% entry 70%`). Visible by default: the animation applies only inside `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: view())`, so every other browser shows the paper at rest. No JavaScript, no opacity fade.

### Day tabs

The five days as journal pages, an ARIA tabs widget (`TripDays`):

- `role="tablist"` with an `aria-label`; each tab is a `<button role="tab">` with `aria-selected`, `aria-controls`, and a roving `tabIndex` (0 on the selected tab, −1 elsewhere).
- Keys: ArrowRight/ArrowLeft move and wrap, Home/End jump to the first/last; selection follows focus.
- Every `role="tabpanel"` is server-rendered with `aria-labelledby` and `tabIndex={0}`; inactive panels are `hidden`, so the whole program stays in the HTML.
- Look: inactive tabs `day-tab` (plum-900 with yellow type, hover plum-800); the selected tab `day-tab-selected` joins the `{colors.card}` panel below it (`rounded-t-xl` tab, `rounded-b-2xl rounded-tr-2xl` panel, Page shadow). The tab row scrolls horizontally on mobile. Focus is a 2px plum-950 outline with offset.
- The schedule inside a panel is a timeline: 2px `{colors.primary}` left rule with `size-3` round plum dots.

### Navigation

- Sticky header on `bg-background/95` with `backdrop-blur-sm` and a hairline `border-primary/15` bottom: lockup left, semibold anchor links (`lg:` only, underline on hover at `underline-offset-[6px]`), compact primary CTA right.
- Footer: 2px `{colors.primary}` top rule, lockup, underlined contact links, copyright.

### Overlays

**`tooltip`**

- Inverse fill (`{colors.foreground}` background, `{colors.background}` text), `{rounded.xl}`, `shadow-xl`, `{typography.caption}` text
- The chat widget panel and modals follow the same inverse-elevation logic at `{rounded.2xl}` and `shadow-2xl`

### Inputs & Forms

- `rounded-md border border-input bg-transparent text-foreground` — no filled input background. Sizes track `Button`'s (`sm` `h-9 px-3 text-xs`, default `h-10 px-4 text-sm`, `lg` `h-12 px-4 text-base`) so an input and a button of the same size line up in a row.
- Hover and focus `border-primary`; invalid (`aria-invalid`) `border-destructive` with a destructive focus outline; disabled `opacity-50`.

### Badges

- `rounded-full px-2.5 py-0.5 text-xs font-medium`, `size-3` icons. Variants: `primary` (`bg-primary`), `secondary` (`bg-secondary`), `destructive`, `outline` (`border-foreground/30`, transparent fill).

### Focus

- Every interactive element shows a 2px outline with offset (`focus-visible:outline-2 focus-visible:outline-offset-2`–`4`) in `{colors.primary}` (plum-950 on the lilac field).

### Other components (data tables, etc.)

- _Not yet defined — extend this section with each component's exact classes as it's built (see `components/ui/<name>/` constants for the source of truth)._

## Do's and Don'ts

### Do

- Keep the page yellow and cards pale yellow — the Instagram yellow is the base.
- Use plum for text, actions, links, hover and focus.
- Use yellow, lilac, terracotta and olive as section/surface colors with plum or near-black text on them (or white text only on plum).
- Give each section one field (terracotta-400, lilac-400, plum-900 or the yellow page) and scope `dark` to the copy column on a plum field.
- Set headlines in black (900) Montserrat with tight negative tracking; emphasize key words in extra-bold inside regular sentences.
- Show the trip's real photos as taped prints: yellow-100 mount, Print shadow, terracotta or lilac washi tape, a short italic caption.
- Build each section's composition from journal pieces (prints, strips, stickers, stamps, journal pages); tilt only the paper.
- Keep every collage piece inside the 20px mobile gutter; let pieces hang past the edge only from `sm:` up.
- Give paper the `settle` class so it lands once on scroll — visible by default, motion only with `no-preference` and `animation-timeline` support.
- Keep shapes round and friendly: pills for chips, 16px cards, square paper.
- Theme with semantic tokens; check every new screen in light **and** dark.

### Don't

- Don't put yellow text on light surfaces, terracotta text on yellow, or white text on yellow, terracotta or olive — it fails contrast.
- Don't re-typeset or redraw the wordmark, seal or dove — use the files in `public/brand/`.
- Don't put a kicker or eyebrow above a headline; the headline opens the section.
- Don't rotate headlines, running copy, chips or CTAs; tilt the backing sheet and keep the content level.
- Don't use hard offset shadows or borders on paper; journal shadows are soft, blurred and plum-tinted.
- Don't hide content until it animates in; motion never gates visibility.
- Don't sprinkle tape, stickers or stamps as loose ornament, or add tape colors beyond terracotta and lilac.
- Don't fall back to the agency template (hero photo + package cards + price table).
- Don't introduce new hues outside the brand palette; the five brand colors plus status scales are the whole set.
- Don't go corporate: no cold grays, sharp-cornered UI or stock-office imagery.
- Don't hard-code `bg-white`, `text-black` or hex colors in components; name brand primitives only for section fields and journal paper, semantic tokens everywhere else.
