# Security — agent guide

**Read when** the change touches: data access (`_services/`), Server Actions (`_actions/`), tRPC procedures, Route Handlers (`route.ts`), auth or cookies, environment variables, user-provided content (forms, URLs, uploads), redirects, HTTP headers, third-party scripts, or dependencies.
**Reference:** `node_modules/next/dist/docs/01-app/02-guides/data-security.md`.

## Rules

### Every endpoint, in this order

Server Actions, tRPC procedures, and Route Handlers are public HTTP endpoints. Anyone can call them without your UI, so hiding a button or gating a page protects nothing. Each one must:

1. **Authenticate:** resolve the user from the server-side session. Never trust a user id sent by the client.
2. **Authorize:** confirm this user may act on _this_ resource. Scope the query by ownership: `where: { id, ownerId: session.userId }`.
3. **Validate:** `safeParse` the input with the feature's zod schema (`app/<feature>/_schemas/`). Treat `FormData`, params, search params, headers, and cookies as untrusted.
4. **Return a DTO:** only the fields the UI renders. Never a raw DB record.

```ts
// app/orders/_actions/cancel-order.ts
"use server";

import { cancelOrderInput } from "~/app/orders/_schemas/order";
import { cancelOrder } from "~/app/orders/_services/orders";

export async function cancelOrderAction(_: unknown, formData: FormData) {
  const input = cancelOrderInput.safeParse(Object.fromEntries(formData));
  if (!input.success) return { error: "Invalid input" };
  return cancelOrder(input.data.orderId); // the service authenticates + checks ownership
}
```

- ❌ `updateOrder(order: Order)`: the client supplies the whole record.
  ✅ `updateOrder(orderId: string, changes: OrderChanges)`: re-read the record on the server, scoped to the session user.
- Actions stay thin. Auth and data access live in `_services/`, and every `_services/` file starts with `import "server-only";`.

### Auth & sessions

- `protectedProcedure` (`widgets/trpc/server/trpc.ts`) only checks that a cookie **exists**. It is not authentication. Never rely on it for private data.
- `proxy.ts` (Next 16's middleware) may do optimistic redirects only. The real check always lives in the service, action, or procedure.
- Session cookies: `httpOnly: true`, `secure: true`, `sameSite: "lax"`, explicit `maxAge`. Never put tokens in `localStorage`/`sessionStorage`.

### Secrets & env vars

- `NEXT_PUBLIC_*` is shipped to the browser. Secrets never get that prefix and are read only in server code.
- Every new env var goes into `.env.example`, with an empty value and a one-line comment.
- Never log, return, or send to PostHog/Sentry any secrets, tokens, passwords, or personal data.

### Output & input handling

- `dangerouslySetInnerHTML` is forbidden, with one exception: escaped JSON-LD (see `SEO.md`).
- URLs that come from users or external data (`href`, `src`, `redirect()` targets) must be checked before use. Allow only `https:` and relative paths; never `javascript:`.
- `returnTo`/`next` redirect params must start with a single `/` and not `//`. Otherwise fall back to `/`.
- Never build a query by string concatenation. Use the client's parameter binding.
- Uploads: check size and file type on the server. Never trust the client-sent MIME type or filename.

### Errors

- Throw `TRPCError` with a code (`UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`, `BAD_REQUEST`) and a generic message. Never return `error.message`, stack traces, or SQL to the client.
- If a user isn't allowed to know a resource exists, respond `NOT_FOUND`, not `FORBIDDEN`.

### Headers & CSP

- Baseline security headers live in `next.config.ts` (`securityHeaders`). Don't remove or weaken them.
- There is no script CSP yet. Don't add one as a side effect of another task.

### Dependencies

- Don't add a package for something the platform or a few lines can do.
- Install with `npm install <pkg>` only. `package-lock.json` must change in the same diff.

## Stop and ask

- Choosing or changing an auth/session mechanism, or replacing `protectedProcedure`.
- Any change to `next.config.ts` headers, a CSP, `serverActions` config, or CORS.
- Adding a dependency.
- Exposing a new `NEXT_PUBLIC_*` variable.
- A destructive operation (delete, payment, account or credential change) whose authorization rules aren't specified.
- You found an existing vulnerability outside your task. Report it in your summary; don't silently fix or ignore it.

## Verify before done

```bash
CHANGED=$(git status --porcelain -uall | awk '{print $NF}' | grep -E '\.tsx?$')   # files you touched
for f in $(echo "$CHANGED" | grep "/_services/"); do grep -q 'import "server-only"' "$f" || echo "missing server-only: $f"; done
echo "$CHANGED" | xargs grep -n "dangerouslySetInnerHTML" /dev/null | grep -v u003c                                   # expect none
echo "$CHANGED" | xargs grep -l '"use client"' /dev/null | xargs grep -n "process\.env\." /dev/null | grep -v NEXT_PUBLIC_  # expect none
git status --porcelain -uall | grep -E "\.env" | grep -v example                                      # expect none
npm audit --prod      # only if dependencies changed; report any high/critical advisories
```

Then confirm in your summary, for each endpoint you added or changed, that it authenticates, authorizes, validates, and returns a DTO.
