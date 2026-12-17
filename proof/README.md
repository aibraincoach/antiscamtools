# Hub front page proof (#70)

Made with `capture.js` (Playwright from the My Call Helper checkout; nothing installed here). Not deployed (`.vercelignore`).

**Fonts are self-hosted** (`fonts/`, with their OFL licences): every capture below logged **0 requests outside the page's own origin**, and all 17 captures are pixel-identical to the Google Fonts version (77927fc).

| Capture | Sideways overflow | "Coming soon" | Controls under 44 px | Focusable in picture | h1 count |
|---|---|---|---|---|---|
| hub-1280-100 | 0 px | no | 0 | 0 | 1 |
| hub-1280-100-hc | 0 px | no | 0 | 0 | 1 |
| hub-1280-200 | 0 px | no | 0 | 0 | 1 |
| hub-1280-200-hc | 0 px | no | 0 | 0 | 1 |
| hub-820-100 | 0 px | no | 0 | 0 | 1 |
| hub-820-100-hc | 0 px | no | 0 | 0 | 1 |
| hub-820-200 | 0 px | no | 0 | 0 | 1 |
| hub-820-200-hc | 0 px | no | 0 | 0 | 1 |
| hub-360-100 | 0 px | no | 0 | 0 | 1 |
| hub-360-100-hc | 0 px | no | 0 | 0 | 1 |
| hub-360-200 | 0 px | no | 0 | 0 | 1 |
| hub-360-200-hc | 0 px | no | 0 | 0 | 1 |
| hub-320-100 | 0 px | no | 0 | 0 | 1 |
| hub-320-100-hc | 0 px | no | 0 | 0 | 1 |
| hub-320-200 | 0 px | no | 0 | 0 | 1 |
| hub-320-200-hc | 0 px | no | 0 | 0 | 1 |

Links (same at every size):

- Skip to main content -> #main
- Anti-Scam Tools -> /
- Open My Call Helper -> /mycallhelper
- Try a sample call first -> /mycallhelper/demo
- ReportFraud.ftc.gov -> https://reportfraud.ftc.gov
- 1-877-908-3360 -> tel:+18779083360
- 1-888-495-8501 -> tel:+18884958501

Text controls: on a 360 phone, Aa > Bigger text > High contrast saved `{"textStep":1,"contrast":"high"}` to `mch.settings`; Escape closed the panel.

Inline links in the footer sentences are exempt from the 44 px target rule (WCAG 2.5.8 inline exception) and are drawn inline on the boards.
