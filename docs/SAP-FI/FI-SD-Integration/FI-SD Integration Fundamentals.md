# FI-SD Integration Fundamentals

## Overview
SD (Sales and Distribution) runs the sale: order, delivery and billing. FI (Financial Accounting) records its money impact. Integration means SD transactions create accounting documents automatically, without manual journal entries. This is the core of the **Order-to-Cash (O2C)** cycle.

## Diagram
```mermaid
flowchart LR
 A["Sales Order<br/>VA01"] --> B["Delivery<br/>VL01N"] --> C["Goods Issue<br/>VL02N"] --> D["Billing<br/>VF01"] --> E["Incoming Payment<br/>F-28"]
 C -.-> F["Dr COGS / Cr Inventory"]
 D -.-> G["Dr Customer / Cr Revenue, Tax"]
 E -.-> H["Dr Bank / Cr Customer"]
```

## Accounting impact by step

| Step | FI posting |
|---|---|
| Sales order | None (commitment only) |
| Delivery creation | None |
| Post goods issue | Dr Cost of Goods Sold, Cr Inventory |
| Billing | Dr Customer receivable, Cr Revenue, Cr Output tax |
| Payment | Dr Bank, Cr Customer |

## Main integration points
- Sales organization is assigned to a company code.
- Business Partner holds both FI and SD customer data.
- Revenue account determination selects G/L accounts.
- Credit management can block risky orders.

## Example
You sell goods for INR 10,000 plus 18% tax. The goods cost INR 6,000.

| Event | Debit | Credit |
|---|---|---|
| Goods issue | COGS 6,000 | Inventory 6,000 |
| Billing | Customer 11,800 | Revenue 10,000; Output tax 1,800 |
| Payment | Bank 11,800 | Customer 11,800 |

## Review questions
- Why does a sales order not post to FI?
- Which step records revenue in the standard flow?

---
[Back to index](README.md)
