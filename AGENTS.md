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
- Site images are Lovable asset pointers in src/assets, named after their content; why: keeps binaries out of the repo.
- Admin panel lives under src/routes/_authenticated/admin.*; data is read/written from the browser client with RLS (has_role admin); why: no server secrets needed.
- Admin role is granted by a signup trigger for autodumas1@gmail.com; why: no hardcoded credentials, roles stay in user_roles.
- Clients are derived from requests grouped by phone, no clients table; why: one source of truth.
- Anon RLS policies must not call has_role (anon lacks EXECUTE); use separate anon policies.
- Administrative login uses signInWithPassword only; provision accounts separately to keep registration out of the login screen.
- Maintenance sheets (maintenance_records) are filled by staff at /ficha (behind _authenticated, admin only), reached via a QR code shown in /admin/fichas; why: customers never fill forms, data stays protected.
