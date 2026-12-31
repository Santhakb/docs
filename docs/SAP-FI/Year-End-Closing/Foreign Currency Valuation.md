# Foreign Currency Valuation

## Overview
Open items and balances in foreign currency are revalued at the closing rate. The difference is an unrealized gain or loss.

## Diagram
```mermaid
flowchart TD
 A["Load closing rates OB08"] --> B["Run FAGL_FCV"] --> C{"Rate movement"}
 C -->|Gain| G["Dr Adjustment / Cr Unrealized gain"]
 C -->|Loss| L["Dr Unrealized loss / Cr Adjustment"]
```

## Example
USD 1,000 payable booked at 83. Closing rate is 85.

Loss = 1,000 x (85 - 83) = INR 2,000.

Whether the valuation is reversed in the next period depends on the configuration and item type. Older releases may use `FAGL_FC_VAL`. Rates here are examples.

## Review questions
- What is the difference between realized and unrealized differences?
- Why is an adjustment account used for open items?

---
[Back to index](README.md)
