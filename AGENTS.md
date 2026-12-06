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
- App defaults to dark (`<html class="dark">`); a floating ThemeToggle removes `.dark` for light mode (tokens in `:root`), saved in localStorage `gb-theme` and applied by an inline head script. `--get` is the same red in both. Why: owner wanted an inverted light mode with "Get" unchanged.
- Fonts: Anton (`font-display`) for headlines, Inter (`font-sans`) for body. Why: athletic look.
- Media uses CDN `.asset.json` pointers in src/assets with matching public/images fallbacks for existing site photography. Why: keep the repo light without breaking non-Lovable hosting.
- The landing hero uses a static bowl photo, no 3D model. Why: owner disliked the 3D bowl.
- Backend is the user's own Supabase project; pricing, macros and order cutoffs must be computed server-side. Why: never trust client totals.
- Public menu reads use a request-scoped publishable client in a server function; staff reads/writes use bearer middleware and RLS. Why: SSR must not use browser sessions or elevated keys.
- Roles are separate rows with own-row read policies, and has_role uses SECURITY INVOKER. Why: own-role checks need no elevated permissions or recursive policies.
- Workbook imports are literal migration rows with source references; absent nutrition remains null and summarized modifiers remain notes. Why: incomplete source data must not become invented checkout totals.
- Menu mutations require an admin role and optimistic updated_at matching, and reset verification flags. Why: prevent unauthorized changes, lost edits and stale pricing approval.
- Protected kitchen pages live under the client-only authenticated layout; a single root auth listener handles identity transitions. Why: avoid SSR session redirects and duplicate subscriptions.
- The imported threejs-scene skill is a licensed reference with Lovable compatibility overrides; never copy its standalone starter into app entry files. Why: preserve existing React/TanStack routing and SSR boundaries.
- Visible "GetBeastfied" text renders through `BrandName` (src/components/brand-name.tsx), with "Get" in the `--get` accent token. Why: owner wants "Get" in its own color everywhere.
- Landing smooth scroll uses lenis, mounted only on the landing route via landing-motion.tsx. Why: keep other pages native scroll.
