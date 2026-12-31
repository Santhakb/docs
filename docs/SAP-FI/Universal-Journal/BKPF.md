# BKPF: Accounting Document Header

## Overview
BKPF stores header data that applies to the whole accounting document.

## Diagram
```mermaid
flowchart TD
 H["BKPF header<br/>company code, document, year"] --> L1["Entry view lines: BSEG"]
 H --> L2["Ledger view lines: ACDOCA"]
```

## Important fields
| Field | Meaning |
|---|---|
| BUKRS, BELNR, GJAHR | Document key, with client |
| BLART | Document type |
| BLDAT | Document date |
| BUDAT | Posting date |
| CPUDT | Entry date |
| XBLNR | Reference |
| WAERS | Document currency |
| STBLG | Reversal document number |

## Review questions
- What is the difference between BUDAT and CPUDT?
- Which field holds the reference number?

---
[Back to index](README.md)
