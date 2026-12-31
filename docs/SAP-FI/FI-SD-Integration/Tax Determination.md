# Tax Determination in Sales

## Overview
SD decides the output tax using the departure country, destination country, customer tax classification and material tax classification. The resulting **tax code** carries the posting to FI.

## Diagram
```mermaid
flowchart TD
 C["Countries: ship-from and ship-to"] --> R["Tax condition record"]
 CT["Customer tax classification"] --> R
 MT["Material tax classification"] --> R
 R --> TC["Tax code and rate"]
 TC --> GL["Output tax G/L, set in OB40"]
```

## Components
- Condition type such as MWST, or country and tax engine specific types.
- Tax code maintained in `FTXP`.
- Condition records maintained in `VK11`.

## Example
Net 10,000 at 18% gives tax 1,800 and invoice total 11,800.

For India, GST is usually split into CGST and SGST for sales within a state, or IGST between states.

## Review questions
- Which two master records hold tax classifications?
- Where are output tax accounts assigned?

---
[Back to index](README.md)
