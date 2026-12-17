# Doctor Setu design system

The brand anchor is #3b8256, from --primary-green in src/app/globals.css. Use it on brand accents. Use #2f6b46 for filled actions with white labels and #245437 for link and emphasis text on light surfaces.

| Purpose | Token or value |
| --- | --- |
| Page and surfaces | --bg-cream, --bg-surface, --bg-subtle |
| Text and metadata | --text-main, --text-muted |
| Secondary | --secondary-teal, with --primary-green-dark where text contrast is required |
| Borders and focus | --border-subtle, --control-border, --focus-ring |
| Success | --status-success-bg and --status-success-text |
| Warning | --status-warning-bg and --status-warning-text |
| Error | --status-error-bg and --status-error-text |
| Information | --status-info-bg and --status-info-text |

Use the platform sans-serif stack, with language-appropriate system fallbacks. Use body text around 16px, supporting text 14px, a fluid 26–36px workspace heading and a fluid public display heading. Use 1.5–1.6 body line height. Align content on 4, 8, 12, 16, 24 and 32px steps. Controls use 8–10px rounding, cards 12–16px, and status pills rounded ends. Use soft shadows for elevation and neutral borders to separate content. Keep existing healthcare photography and CMS artwork. Existing light mode is the supported theme.

Shared control targets should reach 44px where space allows. Show a two-pixel focus outline with an offset. Keep button labels explicit, errors announced and statuses labeled in text. Use mobile disclosure navigation, a semantic main landmark, locally scrollable data tables and viewport-bounded dialogs with focus restoration. Use a 900px workspace navigation breakpoint, a 640px narrow-form breakpoint, and existing public layout breakpoints where content fits. Reduce nonessential motion through the system preference.
