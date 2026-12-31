# Post Goods Issue (PGI) and COGS

## Overview
Post goods issue records that goods have left the company. Stock reduces and, for valuated stock sales, the cost of goods sold is posted. The standard movement type is **601**.

## Diagram
```mermaid
flowchart TD
 PGI["PGI, movement 601"] --> MD["Material document"]
 PGI --> AD["Accounting document"]
 AD --> DR["Dr COGS<br/>GBB with modifier VAY or VAX"]
 AD --> CR["Cr Inventory<br/>BSX"]
```

## Account determination
Accounts come from MM automatic account determination (`OBYC`):
- **BSX** selects the inventory account.
- **GBB** selects the offsetting account. The modifier is often VAY when COGS is a cost element, or VAX otherwise.

## Valuation
The amount is the material's cost (standard or moving average price), not the selling price.

## Reversal
Use `VL09` to reverse goods issue.

## Review questions
- Is COGS posted at selling price? (No, at cost.)
- Which transaction keys are used at PGI?

---
[Back to index](README.md)
