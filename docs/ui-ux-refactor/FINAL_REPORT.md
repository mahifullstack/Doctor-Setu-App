# Doctor Setu UI and UX refactor

The refactor keeps the original eucalyptus brand color #3b8256. Filled actions use the deeper #2f6b46 tone. A platform sans-serif stack, semantic status colors, restrained surfaces and shared focus treatment carry the brand from public discovery into each signed-in workspace. See [Design system](DESIGN_SYSTEM.md) for the token definitions.

- Public discovery now leads with search and appointment entry, supported by an aligned photo gallery. Public navigation, filters, cards and detail layouts reflow across the tested widths.
- The patient, doctor, lab and administration workspaces share a desktop sidebar, mobile menu and main-content landmark. Active navigation is available to assistive technology. Page headers, stats, primary actions, tables and form fields share consistent styling.
- Booking, calendar, administrative review and logout dialogs share native focus containment and Escape behavior. Forms retain field meaning and API payloads while exposing clearer labels, statuses and validation feedback.
- Clinical entry, provider profiles and calendar controls adapt to mobile. Wide tables remain in their own scroll regions with keyboard access. Synthetic IDs, amounts, dates and statuses were checked through the normal booking flows.
- Changes are in the root stylesheet and layout, public and auth views, role page presentation, shared workspace and dialog components, and the audit documents. API handlers, role checks, schemas, clinical transitions and deployment configuration were excluded from the change set.

[Audit](AUDIT.md) records original findings. [Route inventory](ROUTE_INVENTORY.md) lists the route templates and roles. [Refactoring plan](REFACTOR_PLAN.md) records decisions made before implementation. [Verification](VERIFICATION.md) records the comparison matrix and run results.

The final local run covered 59 route-and-role views at seven widths. It reported zero page-level overflow samples and zero axe violations in the scanned default states. TypeScript and the local production build passed. Existing ESLint diagnostics remain. Payment processing, real notifications, report and private document transfer, and formal assistive-technology verification were outside the local test set. No deployment was performed.
