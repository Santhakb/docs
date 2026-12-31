# Intercompany Confirmations

## Overview
Each entity confirms its balances with partners at period end.

## Diagram
```mermaid
sequenceDiagram
 participant A as Company A
 participant B as Company B
 A->>B: Send balance and item list
 B->>A: Confirm or report difference
 A->>B: Agree correction
```

## Confirmation should show
Company pair, account, currency, amount, date and open items. Set a tolerance and deadline, and keep the responses for audit.

## Review questions
- When are confirmations sent?
- Why set a tolerance?

---
[Back to index](README.md)
