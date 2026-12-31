# Trading Partner

## Overview
The trading partner identifies the related group company on a posting. It uses the company ID and is stored in field RASSC in the Universal Journal.

## Diagram
```mermaid
flowchart LR
 C["Company ID defined OX15"] --> M["Set in customer or supplier master"] --> P["Posting carries trading partner"] --> E["Matching and elimination"]
```

## Points
- In older tables the field is often VBUND.
- G/L settings control whether a trading partner may be entered manually.
- A missing value leaves balances that cannot be matched automatically.

## Review questions
- Which field stores the partner in ACDOCA?
- What happens if it is missing?

---
[Back to index](README.md)
