# Currency Fields

## Overview
A line can hold amounts in several currencies at once.

## Diagram
```mermaid
flowchart LR
 D["Invoice USD 1,000"] --> W["WSL: USD 1,000"]
 D --> H["HSL: INR 85,000"]
 D --> K["KSL: group currency EUR 920"]
```

## Fields
| Amount | Currency key | Meaning |
|---|---|---|
| WSL | RWCUR | Transaction currency |
| TSL | RTCUR | Balance transaction currency |
| HSL | RHCUR | Company code currency |
| KSL | RKCUR | Global or group currency |

Additional freely defined currencies use further fields. Exchange rates in the diagram are examples.

## Review questions
- Which field holds company code currency?
- Why should amounts in different currencies never be summed?

---
[Back to index](README.md)
