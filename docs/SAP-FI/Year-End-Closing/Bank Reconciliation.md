# Year-End Bank Reconciliation

## Overview
Each bank G/L balance must agree with the bank statement at the year-end date, after explaining timing differences.

## Diagram
```mermaid
flowchart TD
 S["Bank statement balance"] --> C["Add deposits in transit<br/>Less unpresented payments"]
 C --> Q{"Equals SAP book balance?"}
 Q -->|Yes| OK["Sign off"]
 Q -->|No| I["Investigate items"]
```

## Example
| Item | Amount |
|---|---|
| Statement balance | 500,000 |
| Add deposit in transit | 40,000 |
| Less unpresented cheques | 25,000 |
| Adjusted balance | 515,000 |

## Tools
`FF_5` imports electronic statements and `FEBAN` processes unmatched items. Review bank clearing accounts for old entries.

## Review questions
- What is a deposit in transit?
- Which errors need an entry in SAP books?

---
[Back to index](README.md)
