# Ledger-Specific Postings

## Overview
Use a ledger group to post an adjustment to selected ledgers only.

## Diagram
```mermaid
flowchart LR
 J["Adjustment FB50L<br/>ledger group 2L"] --> N["2L updated"]
 J -.->|"no update"| L["0L unchanged"]
```

## Example: extra local provision
| Debit | Credit | Ledger group |
|---|---|---|
| Provision expense 10,000 | Provision 10,000 | 2L |

## Transactions
`FB50L` and `FB01L`, or Fiori journal entry apps with a ledger group. Accounts managed on an open item basis have restrictions.

## Review questions
- Which field limits the posting?
- Does the leading ledger change?

---
[Back to index](README.md)
