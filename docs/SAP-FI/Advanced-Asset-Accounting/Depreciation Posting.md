# Depreciation Posting

## Overview
The depreciation run posts planned depreciation to the G/L.

## Diagram
```mermaid
flowchart TD
 T["Test run"] --> E{"Errors?"}
 E -->|Yes| F["Fix master data"] --> T
 E -->|No| P["Update run"] --> J["Dr Depreciation expense<br/>Cr Accumulated depreciation"]
```

## Points
- `AFAB`, or `AFABN` in newer releases.
- Run in the background for large volumes.
- Posting is by asset and ledger in S/4HANA.

## Review questions
- Why run a test first?
- What is the journal entry?

---
[Back to index](README.md)
