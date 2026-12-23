---
name: brand-setup
description: Builds the project's design system from the user's own brand. Gathers their brand material (guidelines, logo, website, existing tokens, Figma) and the products whose look they admire, extracts tokens from them, and asks only about the gaps. Falls back to guided defaults only when the user has nothing to share. Applies the result to app/globals.css (including a .dark theme), next/font in app/layout.tsx, app/manifest.ts, DESIGN.md and stories/foundations.mdx, with every text/fill pair checked for WCAG AA contrast. Use right after creating a project with create-spar, or whenever the user wants to rebrand or change design tokens.
argument-hint: [--keep-defaults]
allowed-tools: Read Edit Write Bash Glob AskUserQuestion WebFetch
effort: medium
---

# brand-setup

Build the design system from **the user's brand**, not from ours. The order of authority is:

1. **Their brand material**: guidelines, logo, live product, existing tokens. Values found here are used exactly.
2. **Their taste**: products and sites they admire, and things they dislike. Used to decide anything the material doesn't cover.
3. **Our guided defaults**, only when 1 and 2 leave a gap and the user says "you choose" or has no preference.

You derive everything else (scales, dark theme, foregrounds) and guarantee contrast.

## Files you own in this skill

| File                      | What changes                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------- |
| `app/globals.css`         | Primitive scales, semantic aliases, `.dark` block, fonts, `--radius`               |
| `app/layout.tsx`          | `next/font` imports + CSS variables; metadata `description` (and title if renamed) |
| `app/manifest.ts`         | `name`, `theme_color`, `background_color`                                          |
| `public/brand/`, `app/`   | The user's logo files; `icon`/`apple-icon` if they provided app icons              |
| `DESIGN.md`               | Frontmatter tokens and every prose section, rewritten for their brand              |
| `stories/foundations.mdx` | Font names and brand prose (it mirrors `DESIGN.md`)                                |

Never edit `components/ui/*` to fit the brand. Components use semantic tokens; if one looks wrong, fix the token.

## 1. Read the project first

Read `DESIGN.md`, `app/globals.css`, `app/layout.tsx`, `app/manifest.ts`, `package.json` (`name`), and list `public/brand/`. Pre-fill the name and description so the user only confirms them.

If `$ARGUMENTS` contains `--keep-defaults`, skip steps 2–4. Keep the current palette and fonts, and run only the dark-theme part of step 5, then steps 6–8.

## 2. Gather brand material

Open with one `AskUserQuestion` (multi-select): **"What do you already have for your brand?"**

- Brand guidelines / style guide (PDF, deck, Notion or Figma link)
- Logo or other design files (SVG, PNG, AI/EPS exports)
- A live website or app that already uses the brand (URL)
- Existing design tokens or code (CSS variables, Tailwind config, a tokens JSON)
- Nothing yet: we're starting from scratch

For every option except "nothing yet", ask the user to give the path or URL (they type it via "Other", or in their next message). Then extract from each source:

| Source                       | How to extract                                                                                                                                                                                                        |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PDF / deck                   | `Read` it (use `pages` for long files). Note the named colors with hex/RGB/CMYK (convert CMYK/Pantone to the guide's stated hex, or ask), type families and weights, logo clear-space rules, and any do's and don'ts. |
| SVG logo                     | `Read` the file; collect `fill`/`stroke` hexes. Those are brand colors.                                                                                                                                               |
| PNG/JPG logo, screenshots    | `Read` the image to view it, and describe the dominant colors. Ask the user to confirm exact hexes; eyeballed values aren't brand values.                                                                             |
| Website / app URL            | `WebFetch` the page and its main CSS. Extract the most-used colors, `font-family` stacks, `border-radius` values, shadow style and spacing density. Fetch only URLs the user gave you.                                |
| CSS / Tailwind / tokens JSON | `Read` it and map each value to our semantic tokens (`primary`, `background`, `foreground`, `border`, …).                                                                                                             |
| Figma                        | Use a Figma MCP tool if one is available. Otherwise ask for exported tokens (JSON/CSS) or screenshots of the style page.                                                                                              |

Then **show what you found before using it**: a short table of token → value → source, with each value marked **exact** (stated in the material) or **inferred** (read off an image or page). Ask the user to confirm or correct it in one question.

## 3. Learn their taste

Ask in plain conversation, not a menu, because the answers are open-ended:

1. "Name 2–3 products, apps or sites whose look and feel you love, and what you like about each one."
2. "Anything you want to avoid? (styles, colors, competitors you must not resemble)"
3. "Describe the brand in 3 words." Skip this if the guidelines already state the brand personality.

If they give URLs, `WebFetch` them and note **traits**, not values. For example: palette temperature, how many accent colors, serif vs. sans vs. geometric type, corner roundness, flat vs. layered elevation, dense vs. airy spacing. Summarize the shared traits back to them in one or two sentences.

Use references to **fill gaps and break ties only**. Never copy another brand's exact palette, logo or identity, and never let a reference override a value from the user's own material.

## 4. Ask only about the gaps

List the decisions still open after steps 2–3:

- primary color
- neutral temperature
- page background
- heading and body fonts
- corner style
- elevation
- dark mode
- status colors
- logo
- name and description

Ask about **only those**, at most 4 per `AskUserQuestion`. In each question:

- Put the option derived from their material/references first, marked "(Recommended)", with a short reason ("matches the soft corners in Linear and Notion, which you mentioned").
- Show color or font candidates with `preview` (hex, foreground, contrast ratio from `contrast.mjs`).
- Offer the **guided defaults** below as the remaining options, plus "You choose".

**Guided defaults** (fallback when the user has no material, no preference, or says "you choose"):

| Decision      | Options                                                                            |
| ------------- | ---------------------------------------------------------------------------------- |
| Personality   | Minimal & precise · Warm & friendly · Bold & energetic · Premium & editorial       |
| Primary color | 3 proposals that fit the personality · Keep current (`#000000`)                    |
| Neutrals      | Warm (stone/clay) · Neutral (pure gray) · Cool (slate)                             |
| Background    | Pure white · Tinted off-white from the neutral scale                               |
| Heading font  | Keep Space Grotesk · Inter · A serif (Fraunces) · Any Google Fonts name            |
| Body font     | Keep Inter · Same as headings · Any Google Fonts name                              |
| Corners       | Soft, 8px base (current) · Sharp, 4px base · Round, 12px base                      |
| Elevation     | Subtle shadows on floating layers only (current) · Flat, borders only · Pronounced |
| Dark mode     | Generate a dark theme (recommended) · Light only                                   |
| Status colors | Keep the current muted set · Retune them to harmonize with the primary             |

A user starting from scratch goes through these in up to 3 rounds: identity & color → type & shape → themes & assets.

## 5. Derive tokens

Write hex values only. `contrast.mjs` can't resolve `oklch()` or `rgb()`.

**Brand colors from the user's material are used exactly.** Never shift them silently. Build scales around them; don't replace them.

**Scales:** for each brand hue (the primary, and any secondary or accent in the guidelines), build a `--color-brand-<name>-50…900` scale in HSL. Keep the brand hex at the step whose lightness is closest to it, and use these lightness targets for the other steps: 50→97%, 100→94%, 200→90%, 300→84%, 400→75%, 500→63%, 600→51%, 700→40%, 800→28%, 900→15%. Keep the brand's hue, and reduce saturation slightly toward the extremes.

**Neutrals:** if the material defines grays, use them. Otherwise take the hue and temperature from the brand or the references. Fallback:

| Temperature | Hue  | Saturation |
| ----------- | ---- | ---------- |
| Warm        | 28°  | 18%        |
| Neutral     | 0°   | 0%         |
| Cool        | 215° | 14%        |

Write the result to `--color-gray-50…900`. Also update the `--color-text-*`, `--color-borders-*`, `--color-base-gray` and `--color-base-skeleton` primitives that alias the old gray hexes, so no old hue remains.

**Light semantic aliases:** keep the existing mapping in `@theme`. Change:

- `--color-primary` and `--color-ring` → the brand primary primitive.
- `--color-primary-foreground` → `#ffffff` or `gray-900`, whichever has the higher contrast on primary.
- `--color-background` → white, or `gray-50` if their brand uses a tinted page.
- `--color-accent` / `--color-secondary` → a brand secondary, if the guidelines define one. Otherwise keep the neutral aliases.

**Dark theme:** use the brand's own dark palette if the material has one. Otherwise add this block right after `@theme`:

```css
@custom-variant dark (&:where(.dark, .dark *));

.dark {
  --color-background: /* gray hue/sat, L 8% */;
  --color-card: /* L 11% */;
  --color-muted: /* L 16% */;
  --color-secondary: /* L 16% */;
  --color-accent: /* L 20% */;
  --color-border: /* L 24% */;
  --color-input: /* L 24% */;
  --color-foreground: var(--color-gray-50);
  --color-card-foreground: var(--color-gray-50);
  --color-secondary-foreground: var(--color-gray-50);
  --color-accent-foreground: var(--color-gray-50);
  --color-muted-foreground: var(--color-gray-400);
  --color-primary: /* see below */;
  --color-primary-foreground: /* see below */;
  --color-ring: /* = dark primary */;
  --color-destructive: var(--color-error-400);
  --color-destructive-foreground: var(--color-gray-900);
}
```

- **Dark primary:** if the light primary's lightness is under 30% (black, navy), use `gray-50` with a `gray-900` foreground. Otherwise use the lightest step of the brand scale that passes on the dark background.
- `body` must use `var(--color-background)` and a semantic text token, or dark mode won't change the page.

**Fonts:**

- **Brand font on Google Fonts:** import it from `next/font/google`. The export name uses underscores (`IBM_Plex_Sans`). Set `variable: "--font-<kebab-name>"` and `subsets: ["latin"]`, and put `.variable` on `<html>`.
- **Licensed or custom font** (common in brand guidelines): ask for the `.woff2` files, put them in `app/fonts/`, and use `next/font/local`. Never download a licensed font yourself.
- `--font-sans` lists the heading variable, then the body variable, then system fallbacks.

**Radius, elevation, spacing:** use the values measured from their site or tokens. Otherwise set `--radius` to `0.25rem` (sharp), `0.5rem` (soft) or `0.75rem` (round). Elevation and density choices only change `DESIGN.md` guidance; don't edit components.

**Status colors:** keep the hue families (error stays red, success green). When retuning, match the primary's saturation, and keep `error-500` at ≥ 4.5:1 against white.

## 6. Apply

1. `app/globals.css`: primitives, aliases, the `.dark` block, `--font-sans`, `--radius`, `body`. Rewrite the header comment to describe their brand and where each value came from.
2. `app/layout.tsx`: font imports and variables, `metadata.description`, and `metadata.title` if the name changed.
3. `app/manifest.ts`: `theme_color` = primary hex, `background_color` = background hex, plus `name`/`short_name` if renamed. Keep the comment about why these are literal hex values.
4. Logo files: copy the user's files into `public/brand/` with kebab-case names. Update any `<Image src="/brand/...">` in `app/page.tsx`. If they provided app icons, replace `app/icon`, `app/apple-icon` and `public/icon-*.png`.
5. `DESIGN.md`:
   - Frontmatter: `name`, `description`, `typography.*.fontFamily`, `rounded`.
   - Overview and Key Characteristics, from their guidelines and taste summary. Quote their brand principles if they have them.
   - Colors table with real Light **and** Dark hexes. No "pending" left. Delete the "Known mismatch" note.
   - Dark mode status: now implemented.
   - Typography, Shapes, Logo (with their clear-space/usage rules, if any).
   - Do's and Don'ts, built from their guidelines and their "avoid" answers.
   - Keep the section structure and token names. Agents and components rely on them.
6. `stories/foundations.mdx`: font names and brand prose, matching `DESIGN.md`.

## 7. Verify

```bash
node .claude/skills/brand-setup/contrast.mjs app/globals.css   # must exit 0 for light and dark
npm run check:lint && npm run check:types
npm test                                                        # includes axe color-contrast on every story
npm run build
```

- If a pair fails, adjust **derived** tokens first (scale steps, foregrounds, surfaces) and re-run. Never lower a minimum.
- If the only fix changes an **exact brand color** (for example, white text on their primary fails), **stop and ask**. Offer both options, each with its ratio:
  - (a) a darker or lighter step for that role only, keeping the brand hex for large text and graphics;
  - (b) a different foreground.
- Then tell the user to check `npm run storybook` in light and dark mode, and `npm run dev`.

## 8. Report

Give the user a short summary:

- **Sources used:** which material and which references.
- **Exact vs. derived:** which values came straight from their brand, and which you derived.
- **Final hexes:** primary, background and foreground for light and dark.
- **Contrast changes:** every adjustment you made, with before/after ratios.
- **Still open:** for example, a font license the user needs to provide, missing logo variants, or the dark theme following our recipe because their guidelines have no dark palette.
