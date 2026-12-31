# Non-Leading Ledgers

## Overview
A non-leading ledger is a full parallel ledger for another accounting view, such as local GAAP or tax.

## Diagram
```mermaid
flowchart TD
 P["Posting without ledger group"] --> L["0L"]
 P --> N["2L Local ledger"]
 A["Posting with ledger group for 2L"] --> N
```

## Points
- Activated per company code.
- May use a different fiscal year variant and posting period variant.
- Receives general postings automatically, plus its own adjustments.

The code 2L is an example.

## Review questions
- What does a posting without a ledger group update?
- What can differ from the leading ledger?

---
[Back to index](README.md)
