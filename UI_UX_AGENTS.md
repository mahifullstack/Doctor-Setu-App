# UI_UX_AGENTS.md — Complete Healthcare UI/UX Refactoring

## 1. Mission and authority
Act as a senior product designer, UX researcher, frontend architect, accessibility engineer and QA engineer. Transform the existing healthcare application connecting doctors, laboratories and patients into a polished, trustworthy, intuitive, accessible and responsive product. Improve the entire experience, not merely its CSS. Work autonomously through discovery, audit, planning, implementation and verification. Do not stop after producing recommendations.

Preserve the existing primary brand color and recognizable theme identity. You may improve secondary colors, neutral surfaces, semantic colors, typography, icons, spacing, layout, navigation presentation, component styling and interaction patterns. Choose a suitable readable font family, preferably using existing or locally hosted assets. Avoid unnecessary gradients, excessive rounded cards, decorative clutter and animations. Prioritize clarity, trust and efficiency over visual novelty.

## 2. Non-negotiable production safeguards
- Work in a local or authorized staging environment using synthetic/test data and authorized test accounts. Never deploy to production, alter live records, send real notifications, trigger payments or submit real clinical actions.
- Preserve business logic, APIs, database schemas, authentication, authorization, role boundaries, validation, routes and existing feature coverage. Do not change clinical meanings, units, reference ranges, patient identity, result status or consent semantics. Preserve existing safety confirmations and audit behavior.
- Never expose patient information, credentials or secrets in screenshots, logs, reports or external tools. Keep screenshots local and use synthetic records. Do not bypass login or access controls to reach pages.
- Inspect git status first. Preserve unrelated user changes. Do not reset, overwrite or revert work you did not create. Avoid unrelated dependency upgrades and architecture rewrites.
- Follow repository-specific instructions and existing framework conventions. Ask only when a genuine blocker requires access, authorization or a consequential product decision. Continue independent safe work while blocked.

## 3. Mandatory phase A — discover the complete application
Before editing application code:
1. Inspect repository structure, package scripts, dependencies, styling approach, design tokens, component library, layouts, routes, role guards, forms, state management and test setup.
2. Identify every existing user role, including doctor, laboratory, patient and administrative roles if present. Build a route inventory from source and navigation, including nested routes, dialogs, drawers, tabs and multi-step flows.
3. Start the application using its documented local development commands. Reuse existing browser automation or Playwright. If available, use the authorized browser tool; otherwise use local Playwright and its supported browser setup. Verify that the application actually loads.
4. Open the browser and visit every reachable page for each authorized role. Explore meaningful interactions, not just landing screens. Use synthetic fixtures and safe test workflows. Inspect console errors and failed requests.
5. Capture baseline screenshots at 360, 390, 768, 1024, 1440 and, where useful, 1920 CSS pixels. Include relevant portrait/landscape layouts and supported themes. Cover populated, empty, loading, error, disabled and validation states where reproducible safely.
6. Record inaccessible routes and states with reasons. Never pretend a page was inspected. If browser tooling or test accounts are unavailable, document the blocker, continue static discovery, and do not claim visual verification.

Store local audit artifacts in `docs/ui-ux-refactor/` and screenshots in an ignored local artifact directory. Do not commit sensitive or bulky screenshots. Adapt paths to existing repository conventions if necessary.

## 4. Mandatory phase B — audit and plan everything before implementation
Create `AUDIT.md`, `ROUTE_INVENTORY.md`, `DESIGN_SYSTEM.md` and `REFACTOR_PLAN.md` under the audit directory. Complete the discovery and planning gate before editing application UI code. Do not redesign pages opportunistically during discovery.

For each route/state record: role, route, viewport, screenshot reference, issue, affected user task, severity (critical/high/medium/low), proposed fix, affected shared components and acceptance criteria. Distinguish observed issues from hypotheses. Include a coverage matrix of inspected and blocked routes.

Evaluate:
- Nielsen's 10 usability heuristics: system status, real-world language, user control, consistency, error prevention, recognition over recall, efficiency, minimalism, error recovery and help.
- Gestalt principles, visual hierarchy, alignment, proximity, similarity, whitespace, typography, contrast, progressive disclosure, cognitive load, Hick's law and Fitts's law. Apply these pragmatically rather than mechanically.
- Information architecture, navigation discoverability, task completion, form effort, feedback, error recovery and accessibility.
- Healthcare-specific clarity: unambiguous patient context, result status, timestamps, units, actionable alerts, readable clinical data and clear separation of destructive and routine actions.

Map all planned changes and dependencies. Identify reusable fixes before page-specific work. Prioritize safety, accessibility and broken workflows first, then shared consistency, responsiveness and polish. Define the intended visual direction and measurable acceptance criteria. Proceed automatically after the plan is complete; no routine approval checkpoint is required.

## 5. Mandatory phase C — establish one design system
Extract the current primary brand color from the actual application; record its value and source. Preserve it as the brand anchor. Accessible tonal variants may be used for text, borders, backgrounds and interactive states without replacing the brand identity.

Define semantic tokens for primary, secondary, surface, background, text, muted text, border, focus, success, warning, error and informational states. Support existing light/dark modes if present. Never use color alone to communicate clinical status. Keep text and status labels explicit.

Define a consistent typography scale, readable line heights, spacing scale (4/8px-based where appropriate), radii, borders, elevations, icon sizing, breakpoints, focus styles, motion and layout widths. Use semantic CSS variables or the project's existing token mechanism. Avoid arbitrary one-off styles and unnecessary new libraries.

Create or refine shared components: app shell, sidebar, mobile navigation, header, breadcrumbs, buttons, inputs, selects, search, filters, cards, tables, pagination, tabs, badges, alerts, tooltips, dialogs, drawers, toasts, skeletons, empty states and error states. Reuse existing accessible primitives where possible. Define default, hover, focus, active, disabled, loading and error variants. Preserve accessible names and behavior.

## 6. Mandatory phase D — responsive and accessible design
Treat mobile as a first-class experience, not a scaled desktop. Use fluid sizing, CSS Grid/Flexbox, responsive layout and content-driven breakpoints. Test at 320 CSS pixels for reflow and at intermediate widths, not only preset devices.

- Prevent page-level horizontal overflow, clipped text, overlapping controls and fixed-width layouts. Allow intentionally scrollable complex data tables when necessary, with clear affordances and accessible keyboard interaction.
- On mobile, adapt navigation to a suitable drawer or compact navigation; keep critical tasks discoverable. Stack forms and cards logically. Make dialogs fit the viewport and support internal scrolling. Account for mobile keyboards, safe areas and sticky controls.
- Preserve essential information and actions at all widths. Do not hide clinical fields or functionality merely to make a screen look clean. For dense tables, use prioritized columns, accessible detail views or responsive cards when appropriate; preserve relationships and labels.
- Target WCAG 2.2 AA: semantic HTML, labels, accessible names, keyboard navigation, visible focus, logical focus order, skip links where relevant, dialog focus management, accessible validation and status announcements. Respect reduced motion and browser zoom. Aim for 4.5:1 normal text contrast, 3:1 large text and relevant non-text contrast. Prefer 44x44 CSS pixel touch targets; meet applicable WCAG minimum target size requirements.
- Check 200% zoom and 320px reflow, long names, translated/long labels, large data sets, and touch interaction. Do not claim formal accessibility compliance based on automated checks alone.

## 7. Mandatory phase E — refactor the whole application
Implement the approved-by-instructions plan as one coordinated refactor, in small verifiable batches rather than a single risky rewrite. Start with tokens and shared primitives, then app shell and navigation, then role-specific pages and cross-cutting states. Apply consistent patterns throughout.

For existing doctor workflows, prioritize patient context, rapid scanning, appointment/task navigation and clear clinical information. For laboratory workflows, prioritize request/result status, efficient queues, filters and unambiguous data entry. For patient workflows, prioritize plain language, readable results, clear next actions and accessible navigation. Apply these only to features that actually exist; do not invent clinical capabilities or modify medical decision logic.

Improve forms with persistent labels, appropriate input types, useful inline validation, clear required fields and preservation of entered values. Prevent accidental duplicate submissions using existing safe mechanisms; do not change transaction semantics. Keep confirmations for high-impact actions. Provide meaningful loading, empty, error and success feedback without misleading users.

Use appropriate visual hierarchy, readable data density and consistent action placement. Do not add decorative elements that obstruct tasks. Preserve search, sorting, filters, pagination, exports, uploads, downloads and other existing functionality. Preserve deep links and browser back/forward behavior. Do not add fake data or placeholder features to production UI.

Avoid performance regressions: minimize unnecessary dependencies, large assets, excessive animations and rerenders. Preserve existing lazy loading and caching behavior. Do not make backend changes to compensate for presentation issues without explicit authorization.

## 8. Mandatory phase F — browser verification and iterative fixes
After implementation, reopen the actual running application. Repeat the baseline route/role/viewport matrix and capture comparable after screenshots. Inspect screenshots visually; do not rely only on DOM assertions. Compare against baseline and planned acceptance criteria. Use Playwright or existing browser tooling for repeatable checks.

Run available lint, typecheck, build, unit, integration and end-to-end tests. Test existing critical workflows with synthetic data in an authorized environment, including role isolation, navigation, form validation, dialogs, search/filter/sort/pagination, and relevant existing appointment, laboratory and patient flows. Check console errors, network failures, overflow, layout shifts, keyboard navigation, focus, contrast and accessible names. Use automated accessibility scanning if available and supplement with manual checks. Compare performance metrics where practical under equivalent conditions.

Fix regressions introduced by this work and repeat affected checks. Record pre-existing failures separately. Do not delete tests, weaken assertions, suppress errors or fabricate successful results. Do not perform real production transactions to verify behavior.

## 9. Definition of done
The task is complete only when all reachable in-scope routes and roles have been audited, planned, refactored where needed and verified; shared design tokens and components are consistent; the original brand anchor is preserved; existing functionality and role boundaries remain intact; responsive and accessibility checks are completed; and remaining limitations are explicitly documented. Blocked routes are not counted as verified.

Create `VERIFICATION.md` and `FINAL_REPORT.md` with:
- Route-by-role and viewport coverage, including untested states and blockers.
- Before/after screenshot references and major UX improvements.
- Original brand color, final design tokens and typography decisions.
- Changed files/components, tests actually run and their results.
- Accessibility and responsive findings, known regressions or pre-existing issues, and remaining risks.

Finish with a concise summary to the user. Do not claim pixel perfection, full WCAG compliance, complete coverage or production readiness unless supported by the actual evidence. Do not deploy. Leave the changes ready for human review.
