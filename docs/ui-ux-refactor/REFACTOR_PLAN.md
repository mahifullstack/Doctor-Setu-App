# Refactoring plan

1. Establish semantic root tokens, accessible action contrast, focus, spacing, system typography and reduced-motion defaults. Apply those tokens through the existing CSS Modules and keep the brand anchor.
2. Make the four signed-in surfaces use the same navigation treatment. Add a keyboard-operable mobile disclosure with a current-page label, a desktop active marker, a skip link, role content landmarks and responsive card, form and table sizing.
3. Move existing custom modal overlays to a shared native dialog. Preserve all conditional display, close buttons, request handling and original confirmation actions. Add a text name, viewport scroll, focus containment, Escape dismissal and focus restoration. Keep destructive actions distinct and default the logout confirmation to Cancel.
4. Rework public first impressions around effective discovery. Simplify the hero headline and photography layout, prioritize the search and booking actions, strengthen the public header, and make directories, details, footer and auth screens share the core surface and control rules. Keep CMS-backed content, language selection and booking paths.
5. Apply responsive layouts to three-column clinical entry, two-column registration/profile fields, dense lookup cards and calendar controls. Keep rows intact in keyboard-scrollable regions. Associate booking labels and search names, expose active tabs and filters, and announce errors and loading. Preserve field order and clinical meaning.
6. Run matching route, width and interaction checks, compare local screenshots and fix observed regressions. Run repository lint and TypeScript and attempt the production compilation with isolated dependencies.

Dependencies run from tokens to shell to component consumers. Shared classes handle related pages with one fix. Route-specific edits are reserved for structural overflow, missing semantics or workflow feedback. APIs, proxy/guards, clinical state transitions, notifications, file handling and payment integration remain under their original contracts.

Acceptance checks include document reflow at 320px, contained table overflow, visible keyboard focus, a reachable mobile entry for every sidebar route, control labels discoverable through the accessibility tree, an announced current route, retained booking entry and role boundaries, and intact local GET and validation flows.
