# MCP Server Setup

This project ships an [`mcp.json`](./mcp.json) with the MCP servers we use: `context7` and `shadcn`. This doc explains how to get and configure each one.

## `context7` — no auth required

Fetches up-to-date library docs (Next.js, Tailwind, and anything else). Works out of the box, no credentials needed.

## `shadcn` — no auth required

Official shadcn/ui registry MCP (component browsing/installation). Works out of the box against the public `@shadcn` registry. If we ever add a private registry, credentials for that go in `components.json` (see [shadcn MCP docs](https://ui.shadcn.com/docs/mcp)), not here.

## Troubleshooting

- Run `/mcp` in Claude Code to see connection status per server and surface auth errors.
- Never paste real tokens into commits, PR descriptions, or issue comments — if one leaks, revoke/rotate it immediately.
