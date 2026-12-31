# FI-MM Integration

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart LR
    A["Purchase order"] --> B["Goods receipt Dr Inventory Cr GR/IR"]
    B --> C["Invoice Dr GR/IR Cr Vendor"]
    C --> D["Payment Dr Vendor Cr Bank"]
    B --> E["Account determination OBYC"]
    C --> E
```

| # | Topic | Summary |
|---|---|---|
| 01 | [FI-MM Integration Fundamentals](01-fi-mm-integration-fundamentals.mdx) | Relationship between FI and MM |
| 02 | [Procurement Process](02-procurement-process.mdx) | Purchase requisition and purchase order |
| 03 | [Goods Receipt](03-goods-receipt.mdx) | Accounting impact of GR |
| 04 | [Invoice Receipt](04-invoice-receipt.mdx) | Accounting impact of supplier invoice |
| 05 | [GR/IR Clearing](05-gr-ir-clearing.mdx) | Goods receipt and invoice receipt clearing |
| 06 | [Valuation Classes](06-valuation-classes.mdx) | Material valuation and account determination |
| 07 | [Account Category Reference](07-account-category-reference.mdx) | Valuation class and account determination link |
| 08 | [Automatic Account Determination](08-automatic-account-determination.mdx) | How SAP selects G/L accounts |
| 09 | [Transaction Keys](09-transaction-keys.mdx) | BSX, WRX, GBB, PRD |
| 10 | [Movement Types](10-movement-types.mdx) | Inventory movement and accounting impact |
| 11 | [Material Types](11-material-types.mdx) | Raw materials, finished goods, trading goods |
| 12 | [Price Control](12-price-control.mdx) | Standard and moving average price |
| 13 | [Inventory Valuation](13-inventory-valuation.mdx) | Valuation of stock |
| 14 | [Price Differences](14-price-differences.mdx) | Invoice and purchase price differences |
| 15 | [Subcontracting](15-subcontracting.mdx) | Subcontracting transactions |
| 16 | [Consignment](16-consignment.mdx) | Consignment stock and settlement |
| 17 | [Service Procurement](17-service-procurement.mdx) | Service entry and invoice processing |
| 18 | [Invoice Verification](18-invoice-verification.mdx) | Logistics invoice verification |
| 19 | [GR/IR Reconciliation](19-gr-ir-reconciliation.mdx) | Unmatched receipts and invoices |
| 20 | [Troubleshooting](20-troubleshooting.mdx) | Incorrect automatic G/L postings |
