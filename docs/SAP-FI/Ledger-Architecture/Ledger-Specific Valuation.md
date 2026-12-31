# Ledger-Specific Valuation

## Overview
Foreign currency valuation can follow different rules for each accounting principle.

## Diagram
```mermaid
flowchart TD
 O["Open item in USD"] --> V1["Valuation area for IFRS"] --> L["0L"]
 O --> V2["Valuation area for local GAAP"] --> N["2L"]
```

## Components
- Valuation method: how rates are applied.
- Valuation area: links the method to an accounting principle.
- Run: `FAGL_FCV`, or `FAGL_FC_VAL` in older releases.

## Example
One principle may recognize both gains and losses, while a more prudent local method recognizes only losses.

## Review questions
- What does a valuation area link?
- Why can results differ by ledger?

---
[Back to index](README.md)
