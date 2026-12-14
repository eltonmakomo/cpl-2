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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## CPL site architecture
- Keep the shared header and footer in the root layout via `src/components/site.tsx` so navigation stays consistent on every page.
- The fixed imported legacy page set lives in `src/lib/cpl-content.json`, with asset URLs resolved from saved CDN pointers; use the splat route for supporting legacy pages and explicit routes for primary navigation.
- Use the shared PageIntro component on About, Products and Contact for the light split-copy opening and container-width, rounded photograph; keep the homepage's separate two-card hero unchanged.
- Keep the brand palette, typography and presentation styles in semantic tokens and shared CSS in `src/styles.css` so the visual system is consistent.
- Use shared responsive section-space and panel-inset tokens for page sections and inset banners; keep compact controls and nested cards on their own scale so layout spacing stays consistent without flattening the design.
- Use the heading ink token on light surfaces and the hero foreground token for H1/H2 and their spans in navy sections, so heading contrast stays WCAG AA compliant without changing section backgrounds.
- Contact and quote actions open the published CPL sales email; do not add a submission form without durable delivery and owner notifications.
- Keep the homepage’s two-card hero and its circular heritage badge in the index route, with shared CSS controlling the gap and card proportions so the layout stays consistent across screen sizes.
- Use shared white translucent glass tokens for glass surfaces; keep capability photos lazy with separate copy and number layers and a static image shade for readable text, never a card hover overlay.
- Use the shared CountUp component for statistic reveals; observe visibility only after mount, animate once, and show final values for reduced motion to preserve SSR and accessible reading.
- Keep the scroll-triggered navigation treatment in SiteHeader and shared CSS; preserve header height and the same links to avoid content jumps and inconsistent navigation.
- Render Our History once through HistoryTimeline, with edge-to-edge milestone views and container-aligned intro and controls; share oldest-first content and display-font years and keep view state local because it only changes presentation.
- Keep the client logos in equal duplicated groups with linear CSS motion for a seamless loop; expose pause/play and start paused for reduced motion.
- Rotate only the heritage badge's SVG text, not its center or container; use shared motion state with the icon-only logo control so the badge stays noninteractive and reduced motion is respected.
- Keep the About photo absolutely fitted inside a stretched grid wrapper so the copy alone sets the side-by-side height; reserve a fixed photo height when stacked on phones.
- Use the shared solution-card height token for capability cards and the careers photo section, with lazy background imagery and shared glass tokens for careers copy and CTA so sizing and finish stay consistent.
- Render Corporate Profile through its dedicated presentation component using the preserved legacy text and shared glass/colour tokens, so its photo and statement cards do not affect other legacy pages.
