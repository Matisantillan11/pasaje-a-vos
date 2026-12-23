# SEO — agent guide

**Read when** the change adds or changes a route, page metadata, `app/sitemap.ts`, `app/robots.ts`, OG images, or public content.
**API:** Next.js 16 Metadata API. Details: `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md`.

## Rules

### Every page

- Every `page.tsx` exports `metadata` or `generateMetadata` with a `title` and a unique `description` (~150 chars).
- `title` is the page name only. The root layout's template appends the site name.
  - ❌ `title: "Orders · Pasaje A Vos"` ✅ `title: "Orders"`
- Build absolute URLs from `SITE_URL` (`~/app/_constants/site-url`). Never hard-code a domain or `localhost`.
- A page reachable through several URLs (filters, query params) sets a canonical: `alternates: { canonical: "/orders" }`.

### Public vs. private

- **Public page:** add it to `app/sitemap.ts`.
- **Private page** (authenticated, admin, internal, test): `robots: { index: false, follow: false }`. Leave it out of the sitemap, and add internal-only paths to `disallow` in `app/robots.ts`.

### Dynamic routes (`[id]`)

- Use `generateMetadata`, built from the same data as the page.
- Wrap that shared data function in React `cache()` so it runs once per request.
- Missing entity → call `notFound()` in both `generateMetadata` and the page. Never render an empty page with status 200.

```tsx
// app/orders/[orderId]/page.tsx
import { notFound } from "next/navigation";
import { getOrder } from "~/app/orders/_services/orders"; // wrapped in cache()

export async function generateMetadata({
  params,
}: PageProps<"/orders/[orderId]">) {
  const order = await getOrder((await params).orderId);
  if (!order) notFound();
  return { title: `Order ${order.number}`, description: order.summary };
}
```

### Content & links

- Content that must be indexed is rendered on the server. Never fetch it in a Client Component.
- Internal links use `next/link`. Images use `next/image` with `alt` and `width`/`height` (or `fill` + `sizes`). Only the main above-the-fold (LCP) image gets `priority`.
- One `<h1>` per page and descriptive link text. The rules are the same as `ACCESSIBILITY.md`.
- Moved pages: `permanentRedirect()` (308). Temporary redirects: `redirect()` (307). Fixed path-to-path moves: `redirects()` in `next.config.ts`.

### Social & structured data

- Per-route share image: `opengraph-image.tsx` in the route folder (`ImageResponse`, 1200×630). Without one, the root image is used.
- Add JSON-LD only for real schema.org entities (product, article, organization, breadcrumb). Always escape `<`:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
  }}
/>
```

## Stop and ask

- It's unclear whether a new route is public or private.
- The change removes a public route or changes its URL (needs a redirect decision).
- The change edits `app/robots.ts` beyond adding a `disallow` path for an internal route.

## Verify before done

```bash
CHANGED=$(git status --porcelain -uall | awk '{print $NF}' | grep -E '\.tsx?$')   # files you touched
for f in $(echo "$CHANGED" | grep 'page\.tsx$'); do grep -qE "export (const metadata|(async )?function generateMetadata)" "$f" || echo "missing metadata: $f"; done
echo "$CHANGED" | xargs grep -n "localhost" /dev/null | grep -v site-url   # expect none
npm run build             # robots.txt and sitemap.xml must appear in the route list
```

Then confirm in your summary: each new route is either in `app/sitemap.ts` or marked `noindex`.
