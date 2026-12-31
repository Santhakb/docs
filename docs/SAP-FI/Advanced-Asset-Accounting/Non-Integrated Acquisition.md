# Non-Integrated Acquisition

## Overview
The asset is bought without a purchase order.

## Diagram
```mermaid
flowchart LR
 A["Create asset AS01"] --> B["Post acquisition"] --> C["Pay supplier"]
```

## Options
| Case | T-code |
|---|---|
| With supplier | F-90 |
| Automatic offsetting entry | ABZON |

Entry: Dr Asset, Cr Supplier or clearing account.

## Review questions
- Which transaction posts with a supplier?
- When is no purchase order used?

---
[Back to index](README.md)
