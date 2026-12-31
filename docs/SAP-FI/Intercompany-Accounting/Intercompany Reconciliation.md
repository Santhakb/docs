# Intercompany Reconciliation

## Overview
Reconciliation matches what each company has recorded against its partner.

## Diagram
```mermaid
flowchart TD
 A["A: receivable from B 100,000"] --> M["Match"]
 B["B: payable to A 90,000"] --> M
 M --> D["Difference 10,000: investigate"]
```

## Matching keys
Trading partner, reference, amount, currency and date.

S/4HANA provides Intercompany Matching and Reconciliation (ICMR) in supported releases.

## Review questions
- Which fields help matching?
- What is the difference in the example?

---
[Back to index](README.md)
