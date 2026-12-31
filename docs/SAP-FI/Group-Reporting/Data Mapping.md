# Data Mapping

## Overview
Local G/L accounts are mapped to FS items.

## Diagram
```mermaid
flowchart LR
 G1["110000 Bank INR"] --> F["FS item: Cash"]
 G2["113100 Bank USD"] --> F
```

## Points
- Every relevant account needs a mapping.
- Sign and item type should be consistent.
- Review mapping whenever new accounts are created.

Numbers are examples.

## Review questions
- Can many accounts map to one item?
- What happens to an unmapped account?

---
[Back to index](README.md)
