# Pasaje A Vos

Website for **Pasaje A Vos**, _"la aventura de ser quien viniste a ser"_: travel experiences for creative women that combine outdoor adventure and nature with practical tools for personal and professional growth. Run by Luz, Orne and Azu.

The site is a static landing page in Rioplatense Spanish (`es-AR`). It presents the brand and the trip that's open right now (currently **Pueblo Mágico, Los Gigantes, Córdoba, February 24–28, 2027**). Visitors convert through the pre-registration Google Form or WhatsApp. There's no booking, payment or account system.

Built on the Spar Next.js boilerplate: Next.js 16, React 19, Tailwind 4, Storybook, Vitest, Sentry and PostHog.

## Getting started

```bash
npm install
npx playwright install chromium   # browser for story tests
cp .env.example .env.local        # empty keys keep integrations off
npm run dev                       # http://localhost:3000
npm run storybook                 # http://localhost:6006
```

Checks (all must pass before merging, see [AGENTS.md](./AGENTS.md)):

```bash
npm run check:types && npm run check:lint && npm run check:format && npm test && npm run build
```

## The landing page

`app/page.tsx` stays thin. It exports the metadata and the schema.org `Event` JSON-LD, then renders the sections in `app/_components/`:

| Section      | Component     | Content                                                  |
| ------------ | ------------- | -------------------------------------------------------- |
| Header       | `site-header` | Logo lockup, section anchors, pre-register CTA           |
| Hero         | `hero`        | Headline, dates/place, CTAs, photo collage               |
| Who it's for | `audience`    | "Es 100% para vos si…" checklist                         |
| The place    | `place`       | Pueblo Mágico: refuge, domes, food                       |
| The 5 days   | `trip-days`   | Day-by-day program as keyboard-accessible tabs           |
| Who we are   | `founders`    | Luz, Orne and Azu, plus brand values                     |
| Price        | `investment`  | Included/not included, price, promos, payment conditions |
| Closing      | `closing`     | Final call to pre-register                               |
| Footer       | `site-footer` | Instagram, WhatsApp, form                                |

The look is a **travel journal**: real trip photos taped onto the yellow page with washi tape (`taped-photo`, `photo-strip`, `washi-tape`), plus stickers and the brand seal as stamps. [DESIGN.md](./DESIGN.md) documents the system.

### Opening the next trip

All trip content lives in **`app/_constants/trip.ts`**: dates, place, price, the five-day program, what's included, the audience checklist, values, founders, and the form/WhatsApp/Instagram links. To publish a new trip:

1. Edit `app/_constants/trip.ts`.
2. Replace the photos in `public/trip/` (keep the file names, or update the paths in `trip.ts` and the components).
3. Review the promos and conditions in `app/_components/investment/investment.tsx`. The **Pack Amichas** promo expires on **January 19, 2027**: remove it or mark it expired after that date.
4. Update the copy that names the destination directly (hero, place and metadata in `app/page.tsx`).
5. Run the checks.

## Brand

- **Colors:** yellow `#FFF361` page, plum `#5A0528` for text and actions, with terracotta, lilac and olive as section colors. A "plum night" dark theme exists, but the site defaults to light. These hexes were inferred from the trip deck and Instagram posts, not taken from an official guide.
- **Type:** Montserrat, self-hosted through `next/font`.
- **Logos:** `public/brand/pasaje-a-vos-lockup.png`, `-seal.png`, `-dove.png` and `-seal-color.png`. These are rasters extracted from the deck, so official SVGs are still pending.
- **Icons:** the color seal is used for `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` and the manifest icons in `public/`.
- To change the brand tokens, use the `/brand-setup` skill in Claude Code instead of editing tokens by hand.

The raw brand material (the trip deck and Instagram screenshots) goes in `brand-source/`, which is git-ignored and never shipped.

## Updating the boilerplate

`.spar.json` records the boilerplate version and file hashes (commit it, don't edit it). To update:

```bash
npm run spar:update   # add --dry-run to preview
```

Files you never changed are updated. Files you changed are kept: when the template also changed them, its new version is written next to yours as `<file>.spar-new` for you to merge. Commit before updating.

## Deploying

Set `NEXT_PUBLIC_APP_URL` to the production origin in every deployed environment. Canonical URLs, `robots.txt`, `sitemap.xml`, OG URLs and the JSON-LD are built from it, and fall back to `http://localhost:3000`.

## Structure

```
app/          routes; the landing's sections live in app/_components/, trip content in app/_constants/trip.ts
components/   shared UI (ui/ = design system, icons/)
hooks/ utils/ shared, domain-agnostic code
widgets/      infra integrations (Sentry, PostHog, tRPC)
providers/    app-wide providers
public/       brand/ (logos), trip/ (photos, washi tape), app icons
```

## Documentation

| Doc                                    | About                                                            |
| -------------------------------------- | ---------------------------------------------------------------- |
| [AGENTS.md](./AGENTS.md)               | Entry point for AI agents: commands, doc map, definition of done |
| [PRODUCT.md](./PRODUCT.md)             | Product context: audience, offer, positioning, voice, evidence   |
| [DESIGN.md](./DESIGN.md)               | Design system: tokens, travel-journal components, rules          |
| [FOUNDATIONS.md](./FOUNDATIONS.md)     | Architecture, naming, folder structure, React/Next practices     |
| [CONTRIBUTION.md](./CONTRIBUTION.md)   | Branches, commits, PRs, evidence bar                             |
| [ACCESSIBILITY.md](./ACCESSIBILITY.md) | WCAG 2.2 AA rules and enforcement                                |
| [SEO.md](./SEO.md)                     | Metadata, sitemap, structured data                               |
| [SECURITY.md](./SECURITY.md)           | Trust boundaries, secrets, headers, reporting                    |
| [MCP_SETUP.md](./MCP_SETUP.md)         | MCP servers for agents                                           |
| [docs/](./docs)                        | How-to guides (tRPC, Sentry, PostHog)                            |

## Reporting a vulnerability

Don't open a public issue. Contact the maintainers privately with steps to reproduce.
