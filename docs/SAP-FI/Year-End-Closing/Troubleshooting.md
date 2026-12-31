# Year-End Closing Troubleshooting

## Overview
Find the failing step, read the message or log, fix the cause and rerun in test mode.

## Diagram
```mermaid
flowchart TD
 E["Closing error"] --> T{"Where?"}
 T --> P["Period closed: check OB52"]
 T --> A["Asset close: check incomplete assets and depreciation log"]
 T --> F["Valuation: check rates and accounts"]
 T --> C["Carryforward: check OB53"]
```

## Common issues
| Issue | What to check |
|---|---|
| Retained earnings missing | OB53 and G/L master |
| Valuation has no rate | OB08 |
| Subledger and G/L differ | Reconciliation accounts and interfaces |
| Asset values differ | Depreciation areas and account determination |

## Review questions
- Why test before the update run?
- Where is the retained earnings account set?

---
[Back to index](README.md)
