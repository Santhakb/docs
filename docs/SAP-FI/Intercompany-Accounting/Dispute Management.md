# Intercompany Dispute Management

## Overview
Unmatched items need an owner, a reason and a deadline.

## Diagram
```mermaid
stateDiagram-v2
 [*] --> Open
 Open --> Investigating
 Investigating --> Agreed
 Investigating --> Escalated
 Escalated --> Agreed
 Agreed --> Corrected
 Corrected --> [*]
```

## Common causes
Timing, price or quantity differences, exchange rates, missing documents and wrong trading partner.

Record the reason and correction, and escalate items that pass the deadline.

## Review questions
- Name three causes.
- When should you escalate?

---
[Back to index](README.md)
