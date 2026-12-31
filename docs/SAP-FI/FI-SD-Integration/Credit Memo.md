# Customer Credit Memo

## Overview
A credit memo reduces what a customer owes, for example after a price error, damage or an agreed discount. It can exist without any goods return.

## Diagram
```mermaid
flowchart TD
 R["Credit memo request"] --> A{"Approved?<br/>Billing block removed"}
 A -->|Yes| C["Credit memo billing G2"]
 A -->|No| X["Reject"]
 C --> F["Dr Revenue or deduction, Dr Tax<br/>Cr Customer"]
```

## Example
Price overcharged by 1,000 plus 18% tax.

| Debit | Credit |
|---|---|
| Revenue or deduction 1,000; Output tax 180 | Customer 1,180 |

## Note
A credit memo request usually has a billing block so someone approves it first. Link it to the original invoice for a clear audit trail.

## Review questions
- How is a credit memo different from invoice cancellation?
- Why use a billing block?

---
[Back to index](README.md)
