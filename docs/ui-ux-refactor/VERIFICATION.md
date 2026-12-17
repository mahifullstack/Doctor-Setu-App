# Verification

## Coverage matrix

The public role includes a representative seeded doctor, a representative seeded lab and the intentional 404. Shared provider routes count once per subtype because the shell and page data differ.

| Role | View count | Pages checked |
| --- | ---: | --- |
| Public visitor | 10 | Home, search directories, seeded detail pages, login, both patient registration URLs, provider registration and 404 |
| Patient | 12 | Every patient route from the route inventory |
| Doctor | 11 | Every doctor and shared provider route in the inventory |
| Laboratory | 11 | Every lab and shared provider route in the inventory |
| Administrator | 15 | Every admin route from the route inventory |

The route matrix uses 320, 360, 390, 768, 1024, 1440 and 1920 CSS pixels. Before snapshots are in `.next/ui-ux/pre-change/`, intermediate snapshots are in `.next/ui-ux/after/`, and final snapshots are in `.next/ui-ux/verified/`. The per-role JSON files provide the route, document status, headings, width measurements, failed local requests and axe findings. PNGs are named by role, route and width. Contact sheets use the same capture order. All browser contexts used the built app, real route guards, seed accounts, and the loopback API. The 404 and guest identity probes are expected.

## Comparison index

| Surface | Comparable screenshot stem | What to look for |
| --- | --- | --- |
| Public discovery | `public__home--390`, `public__home--1440` | Direct headline, search and action hierarchy, stable photo layout |
| Doctor and lab listing | `public__doctors--390`, `public__labs--390` | Tighter top spacing, larger controls and contained cards |
| Auth | `public__login--390`, `public__register__provider--390` | Shorter mobile sign-in header and labeled registration steps |
| Patient workflow | `patient__patient__book--390`, `patient__patient__lab-booking--320` | Workflow starts immediately below the menu, with visible field names and reflow |
| Clinical workspace | `doctor__provider__schedule--390`, `lab__provider__lab-calendar--390` | Reachable mobile navigation, contained table scrolling and calendar controls |
| Admin | `admin__admin--390`, `admin__admin__cms--1440` | Compact workspace header, stronger form hierarchy and accessible actions |
| Dialog | `patient__logout--390`, `public__booking--390` | Native focus boundary, visible confirmation choices and viewport fit |

## Test scope

The audited app is a local, isolated Webpack production build. The configured development CLI was tried first; Windows blocked Turbopack's dependency junctions. The production compilation and browser work use the installed Next.js version. Browser contexts block external requests. Only the isolated fixture database received synthetic appointment and lab-booking writes.

The record set started with populated doctor/lab directories, department lists, a diagnostic test catalog and doctor schedules. It started with empty appointment and lab queues, reports, reviews and notifications. Successful synthetic bookings populated the relevant patient, doctor and lab queues. External payments, transmitted messages, private document uploads/downloads, signed reports and clinical prescription submission were outside the exercised states. The browser matrix covers route templates with representative synthetic detail records. It covers Chromium responsive layouts, keyboard and touch emulation. Physical-device browsers and assistive technology were outside the run. Reflow width checks supplement browser inspection and automated accessibility findings.

## Results

| Check | Final result |
| --- | --- |
| Playwright route and viewport matrix | 59 views and 413 viewport samples. Nine baseline views showed page or main-content overflow. Zero final samples exceeded available width. Local horizontal scrolling remains on wide tables. |
| Visual review | Compared baseline and final mobile and desktop route sheets for every role. Rechecked the doctor detail layout and unbroken test fees at 320px after screenshot review. |
| Axe Core | 59 route scans at 390px across WCAG 2.0–2.2 A/AA rules. Twelve route-level findings in the first post-change pass, zero reported in the final pass. Open states and screen reader behavior have separate, narrower coverage. |
| Playwright workflows | 32 of 33 final checks passed initially. A lab-dialog assertion ran before the fields loaded. It passed when the harness waited for the labeled input. Supplemental directory pagination and homepage chart/scale checks also passed. |
| Booking and role checks | Patient created appointment and lab bookings in the isolated fixture database. The corresponding doctor and lab queues displayed them. Guest redirect, workspace role redirects and doctor/lab subtype API denials behaved as expected. |
| Keyboard and responsive interaction | Skip links, active workspace navigation, browser back, schedule table scrolling, dialog Escape and restored focus passed. Touch menu checks ran at landscape and intermediate widths. The homepage passed a 200% CSS scaling sample. |
| Build and TypeScript | Local Webpack production build and standalone TypeScript checking passed. |
| ESLint | Baseline recorded 23 errors and 8 warnings. Final recorded 20 errors and 7 warnings. The remaining diagnostics are existing hook and unused-variable/image warnings. |
| Repository tests | No unit, integration or end-to-end script is configured. Playwright was run independently with Chrome and isolated seed data. |
| Git | Diff whitespace check passed. App configuration, API modules, guards, models and deployment files are outside the diff. |

Supplemental results are in `.next/ui-ux/verified/rechecks.json`. The side-by-side previews are `.next/ui-ux/comparison-home.png` and `.next/ui-ux/comparison-patient-workspace.png`. The final route log contains expected guest identity 401 responses and one deliberate 404. No other failed local requests were recorded in the final route matrix.
