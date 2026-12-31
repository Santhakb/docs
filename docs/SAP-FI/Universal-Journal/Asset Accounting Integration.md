# Asset Accounting Integration

## Overview
Asset acquisitions, depreciation and retirements post into the Universal Journal with the asset number, by ledger.

## Diagram
```mermaid
flowchart LR
 AC["Acquisition"] --> U["ACDOCA<br/>ANLN1, ANLN2"]
 DP["Depreciation run"] --> U
 RT["Retirement"] --> U
 U --> R["Asset and G/L reports"]
```

## Points
- Depreciation areas are linked to ledgers or accounting principles.
- Asset values and G/L values come from consistent data.
- Planned values and some statistical asset data use other tables.

## Depreciation entry
Dr Depreciation expense, Cr Accumulated depreciation.

## Review questions
- Which field holds the main asset number?
- How are different valuations represented?

---
[Back to index](README.md)
