<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Pasaje A Vos — agent guide

Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind 4 · Radix UI · tRPC + TanStack Query · zod · Vitest + Testing Library · Storybook 10 · Sentry · PostHog. Package manager: **npm**.

## Commands

| Task       | Command                                              |
| ---------- | ---------------------------------------------------- |
| Dev server | `npm run dev`                                        |
| Types      | `npm run check:types`                                |
| Lint       | `npm run check:lint` (`npm run fix:lint` to autofix) |
| Format     | `npm run check:format` (`npm run format` to write)   |
| Tests      | `npm test` (unit/spec + every story, incl. axe)      |
| Build      | `npm run build`                                      |

## Project documentation

Everything below the generated block above is project-specific. Read only the docs whose bucket matches the task — the rest wastes context.

### Always read

- [`FOUNDATIONS.md`](./FOUNDATIONS.md) — architecture (route folders in `app/` as the feature unit, dependency direction), file naming and placement, component conventions, React/Next.js practices, testing. Read before creating, naming, or placing any file.
- [`CONTRIBUTION.md`](./CONTRIBUTION.md) — branch/commit/PR conventions and the evidence bar. PRs are created with the `create-draft-pr` skill from [`.github/pull_request_template.md`](./.github/pull_request_template.md) — don't fill it by hand.

### Read when the task touches it

| Doc                                                    | Read when the change touches…                                                                                          |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| [`ACCESSIBILITY.md`](./ACCESSIBILITY.md)               | Any UI: markup, components, forms, focus, motion, color                                                                |
| [`DESIGN.md`](./DESIGN.md)                             | Styling, tokens, or `components/ui/` (the design system)                                                               |
| [`SEO.md`](./SEO.md)                                   | Routes, pages, metadata, sitemap/robots, public content                                                                |
| [`SECURITY.md`](./SECURITY.md)                         | Data access, Server Actions, tRPC, Route Handlers, auth, cookies, env vars, user input, redirects, third-party scripts |
| [`docs/HOW_TO_USE_TRPC.md`](./docs/HOW_TO_USE_TRPC.md) | Adding or calling tRPC procedures                                                                                      |
| `docs/HOW_TO_TEST_*.md`                                | Verifying the Sentry or PostHog integrations                                                                           |

## Skills & boilerplate files

- **`/brand-setup`** (`.claude/skills/brand-setup/`): the only way to change the brand: palette, dark theme, fonts, radius, manifest colors, `DESIGN.md`. Use it instead of hand-editing tokens. If `DESIGN.md` still describes the boilerplate's default brand (single black accent, Space Grotesk + Inter), suggest it.
- **`.spar.json`** is written by `create-spar` to track boilerplate updates. Never edit or delete it.
- **`<file>.spar-new`** is a pending boilerplate update for a file the user changed. When asked to resolve it, merge the relevant changes into `<file>`, then delete the `.spar-new` file. Never overwrite the user's version wholesale.

## Non-negotiables

1. **Reuse before you write.** Search the shared layers and the feature's route folder first (FOUNDATIONS → Principles).
2. **Feature code lives in its route folder (`app/<feature>/_<kind>/`); entry files (`page.tsx`, `layout.tsx`) stay thin.** Never import a sibling feature's `_` folders — promote shared code to `components/`, `hooks/`, or `utils/`.
3. **Server Components by default;** `"use client"` only on the leaf that needs it.
4. **Every Server Action / tRPC procedure / Route Handler authenticates, authorizes, validates with zod, and returns a DTO.** Server-only files start with `import "server-only";`.
5. **WCAG 2.2 AA:** semantic HTML, labels, keyboard access, visible focus. Axe failures fail the build — fix, don't disable.
6. **Every page exports metadata;** new public routes go in `app/sitemap.ts`.
7. **No secrets in `NEXT_PUBLIC_*`, logs, or analytics.** New env vars go in `.env.example`.
8. **Ship tests with behavior** (spec preferred). No `any`, no `@ts-ignore`.
9. If a rule is missing or ambiguous, stop and ask — then record the answer in the right doc.

## Definition of done

- [ ] `npm run check:types`, `npm run check:lint`, `npm run check:format`, `npm test`, `npm run build` all pass.
- [ ] Files placed and named per FOUNDATIONS; no imports from sibling features' `_` folders.
- [ ] UI changes: keyboard-tested, story added/updated, no new axe violations.
- [ ] New routes: metadata, `loading`/`error` where data is fetched, sitemap entry (public) or `noindex` (private).
- [ ] Data/mutation changes: auth + authorization + validation on the server; DTO returned.
- [ ] Docs updated if you introduced or changed a convention.
