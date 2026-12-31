# Impairment

## Overview
An asset is impaired when its carrying amount is higher than its recoverable amount (IAS 36 and Ind AS 36).

## Diagram
```mermaid
flowchart TD
 C["Carrying amount 500,000"] --> T{"Above recoverable amount 420,000?"}
 T -->|Yes| L["Impairment loss 80,000"]
```

## Posting
Dr Impairment loss, Cr Accumulated impairment or depreciation.

In SAP this is often posted as unplanned depreciation, for example with `ABAA`, using the correct transaction type and accounts.

## Review questions
- What is recoverable amount?
- How can SAP record the loss?

---
[Back to index](README.md)
