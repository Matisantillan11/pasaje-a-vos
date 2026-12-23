# Pasaje A Vos

An agentic-first Next.js boilerplate: a design system, observability, type-safe data fetching, and written conventions that humans and AI agents both follow.

## Create a project

One-time setup, since the package is private on GitHub Packages. You need a GitHub token with `read:packages` and read access to the repository:

```bash
echo "@matisantillan11:registry=https://npm.pkg.github.com" >> ~/.npmrc
echo "//npm.pkg.github.com/:_authToken=<YOUR_GITHUB_TOKEN>" >> ~/.npmrc
```

```bash
npm create @matisantillan11/spar@latest my-app
# or: npm run create @matisantillan11/spar my-app · yarn create @matisantillan11/spar my-app
```

This copies the boilerplate, renames it, creates `.env.local`, runs `git init` and installs dependencies with the package manager you used. Then open the project in Claude Code and run `/brand-setup`. Share your brand material (guidelines, logo, website, existing tokens) and products whose look you like. It builds `DESIGN.md`, `app/globals.css`, fonts and the manifest from them, and guides you with defaults only if you have nothing yet.

## Getting started

```bash
npm install                 # skip if the CLI already installed
npx playwright install chromium   # browser for story tests; the CLI does this too
cp .env.example .env.local   # skip if the CLI already created it; empty keys keep integrations off
npm run dev                     # http://localhost:3000
npm run storybook               # http://localhost:6006
```

## Updating the boilerplate

Projects record the boilerplate version and a hash of every file it shipped in `.spar.json` (commit it, don't edit it). To move to the latest version:

```bash
npm run spar:update             # runs: npx @matisantillan11/create-spar@latest update   (add --dry-run to preview)
```

- Files you never changed are updated.
- Files you changed are kept; if the template also changed them, the new version is written next to yours as `<file>.spar-new` for you to merge.
- `package.json` is merged key by key: new and untouched scripts/dependencies are updated, ones you changed are kept and reported.
- Files you deleted stay deleted; files removed upstream are reported, never deleted.

Commit before updating so the update is one reviewable diff.

## Deploying

Set `NEXT_PUBLIC_APP_URL` to the production origin in every deployed environment. Canonical URLs, `robots.txt`, `sitemap.xml`, and OG URLs are built from it and fall back to `http://localhost:3000`.

## Reporting a vulnerability

Don't open a public issue. Contact the maintainers privately with steps to reproduce.

## Structure

```
app/          features — one route folder each, with _components/, _services/, _actions/, …
components/   shared UI (ui/ = design system, icons/)
hooks/ utils/ shared, domain-agnostic code
widgets/      infra integrations (Sentry, PostHog, tRPC)
providers/    app-wide providers
```

## Documentation

| Doc                                    | About                                                            |
| -------------------------------------- | ---------------------------------------------------------------- |
| [AGENTS.md](./AGENTS.md)               | Entry point for AI agents: commands, doc map, definition of done |
| [FOUNDATIONS.md](./FOUNDATIONS.md)     | Architecture, naming, folder structure, React/Next practices     |
| [CONTRIBUTION.md](./CONTRIBUTION.md)   | Branches, commits, PRs, evidence bar                             |
| [DESIGN.md](./DESIGN.md)               | Design tokens                                                    |
| [ACCESSIBILITY.md](./ACCESSIBILITY.md) | WCAG 2.2 AA rules and enforcement                                |
| [SEO.md](./SEO.md)                     | Metadata, sitemap, structured data                               |
| [SECURITY.md](./SECURITY.md)           | Trust boundaries, secrets, headers, reporting                    |
| [MCP_SETUP.md](./MCP_SETUP.md)         | MCP servers for agents                                           |
| [docs/](./docs)                        | How-to guides (tRPC, Sentry, PostHog)                            |
