# Settlement of AuC

## Overview
Settlement moves collected costs from the AuC to completed assets.

## Diagram
```mermaid
flowchart TD
 A["AuC 1,000,000"] --> R["Distribution rules"]
 R --> B["Building 700,000"]
 R --> M["Machine 300,000"]
```

## Transactions
For line-item managed AuC, `AIAB` defines distribution rules and `AIBU` executes settlement. Project or order AuC uses their own settlement functions.

Dr Final asset, Cr AuC.

## Review questions
- What is a distribution rule?
- What happens to the AuC balance?

---
[Back to index](README.md)
