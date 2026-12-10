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

## Project structure

- Keep ORTO as a single-page French marketing site with anchored sections, matching the supplied page structure and navigation.
- Reference uploaded photos and videos through Lovable CDN `.asset.json` pointers in `src/assets/orto/`; keep the original media binaries out of the repository to avoid bloating the app.

- Build contact email drafts with the browser-safe helper in `src/lib/contact.ts`; never report opening a draft as delivered mail.
- Keep the cushion anatomy in a lazy client-only R3F scene inside the existing anchored page, with pure scroll stages in `src/lib/anatomy.ts`; this preserves SSR and makes separation and reassembly testable.
- Use custom contour geometry for the ORTO cushion based on the supplied exploded-view reference, not generic furniture assets; its internal parts need independently animated meshes.
