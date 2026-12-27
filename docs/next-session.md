> Update at the end of any session that changed state. Keep it lean. Detail lives in `docs/HANDOVER.md`.

## Status
- Status: Shipped
- Updated: 2026-12-27
- 27 Dec (builder, Inbox 399): with a Windows contrast theme on, the chosen tool, view and material looked like the rest, and the title box showed no focus; redrawn with the theme's own colours at the end of src/styles/app.css (test in tests/e2e/a11y.spec.ts). Anything new that is only a background or a shadow needs a line there.
- This session (24 Dec, builder): the open PRs (#20 to #23) and Dependabot #19 are now one draft, so Vin merges once. Also (25 Dec): the README opens with the live link, the stage and a picture. Dependabot now follows house's preset (monthly, one group, a week's wait after a release).
- Earlier: started this file so the DevPulse hub can show the project's stage (the hub reads `docs/next-session.md`, not `docs/HANDOVER.md`), and pointed the progress-notes rule in `CLAUDE.md` at it. Docs only.
- 25 Dec: the page no longer asks to be drawn behind an iPhone's notch (`viewport-fit=cover`): its panels had no margin for it
- 25 Dec: browsers are told not to translate the page (Chrome's translator swaps React's text nodes and the app crashes on the next change)
- Next step: merge the open PRs; nothing else is planned.
- Waiting on Vin: merge #20 (security fixes; also fixes the lint failure on main), then draft #21 (press Ready for review first), then comment `@dependabot recreate` on #19. Optional: the About box, social preview and private vulnerability reporting in `docs/NEEDS-VIN.md`.

Read `CLAUDE.md`, then `docs/HANDOVER.md` (where things are, how to work here) before starting.
