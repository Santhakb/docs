# Customer Reconciliation Account

## Overview
The reconciliation account is a balance sheet G/L account that summarizes all customer subledger postings. It is entered in the BP company code data.

## Diagram
```mermaid
flowchart TD
 A["Customer A: 11,800"] --> R["Trade Receivables G/L<br/>Total: 17,700"]
 B["Customer B: 5,900"] --> R
 R --> BS["Balance Sheet"]
```

## Rules
- G/L master has reconciliation account type **D** (customers).
- Direct manual posting to it is not allowed.
- Changing it affects new postings; existing items keep the original account.

## Checks
`FBL5N` shows customer line items. Compare their total with the reconciliation account balance, considering all accounts and special G/L items.

## Review questions
- Why can you not post directly to a reconciliation account?
- Which account type value is used for customers?

---
[Back to index](README.md)
