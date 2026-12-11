<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Frontend only: all content is static in src/data/*.ts; no backend calls. Why: user requested static UI over an existing backend.
- Animations use GSAP (src/components/site/Reveal.tsx for scroll reveals). Why: user's chosen animation library.
- Glass effects: put an empty absolutely-positioned `.liquidGL` + unique class layer behind content, mark the content `data-liquid-ignore`, and call useLiquidGL(selector). Why: liquidGL otherwise blocks clicks and refracts a stale snapshot of its own content.
- Home page content is driven by the `for` search param (seekers | owners). Why: the audience toggle swaps the whole landing page and should be linkable.
- Fonts: DM Sans for headings (--font-display), Inter for body (--font-sans).
- Property cards are horizontal on phones and vertical from `sm` up (PropertyCard `layout="row"` forces horizontal). Why: user wants a listing-app feel on mobile.
- Read route search params by destructuring `Route.useSearch()`. Why: zod-adapter fallback types surface as an index signature, so dot access fails TS4111.
- /faq was replaced by /platform (owner SaaS page). Why: user asked for something other than an FAQ page.
- Per-flat/per-seater photos live in src/components/property/UnitPhotos.tsx; sample data is generated from the property, shown only for Building and PG types. Why: owners upload photos per flat/seater for those types only.
