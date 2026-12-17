# Route inventory

Next.js App Router pages use server layouts and route guards, with client-side fetch state for role workflows. Public discovery uses CSS Modules and EN/HI/GU translations. Panel pages share Panel.module.css. Forms use native constraints, component state and API-side validation. Toast and language providers sit at the root. No theme switch, unit runner, integration runner or browser test script is configured in package.json.

| Role | Pages | Related states and interactions |
| --- | --- | --- |
| Visitor | /, /doctors, /doctors/[slug], /labs, /labs/[slug] | Navigation, language, global search, directory filters and sort, pagination, profile facts, booking dialogs, CMS content, section links |
| Visitor | /login, /register, /register/patient, /register/provider | Login, show password, patient registration and provider type/document steps. /register/patient renders the same patient registration component as /register. |
| Visitor | Unmatched URL, unknown doctor/lab slug | Not-found screen and home recovery |
| Patient | /patient, /patient/find-doctor, /patient/book, /patient/appointments | Dashboard, search, filters, preselected doctor, date and slots, appointment/lab tabs and cancellation |
| Patient | /patient/find-lab, /patient/lab-booking, /patient/reports, /patient/prescriptions | Lab search, booking and collection, results and report download, prescription detail |
| Patient | /patient/payments, /patient/reviews, /patient/profile, /patient/notifications | Payment history, review form, medical profile, notifications, sign-out |
| Doctor | /provider, /provider/schedule, /provider/appointments, /provider/calendar, /provider/patients, /provider/prescriptions | Consultation schedule, queue and filters, rescheduling, calendar detail, patient list and prescription entry |
| Lab | /provider, /provider/tests, /provider/packages, /provider/lab-bookings, /provider/lab-calendar, /provider/home-collection | Diagnostic catalog, packages, booking status, report upload, calendar detail and collection queue |
| Doctor and lab | /provider/profile, /provider/notifications, /provider/earnings, /provider/reviews, /provider/password | Provider-specific profile, notifications, earnings, reviews, password and sign-out |
| Administrator | /admin, /admin/approvals, /admin/doctors, /admin/labs, /admin/patients | Overview, approval/rejection/document dialogs, provider editing and patient management |
| Administrator | /admin/appointments, /admin/lab-bookings, /admin/departments, /admin/lab-categories, /admin/payments | Operational tables, status updates, department/category forms and payment history |
| Administrator | /admin/reviews, /admin/cms, /admin/settings, /admin/audit-logs, /admin/profile | Moderation, CMS tabs and uploads, settings, audit search and identity |

The proxy redirects unauthenticated and wrong-role sessions. Provider capabilities further depend on the doctor/lab subtype guarded by the provider APIs. Document and report APIs are download endpoints, not page routes. Navigation, logout confirmation, loading boundaries, toasts, empty states and failures apply across the matrix.

