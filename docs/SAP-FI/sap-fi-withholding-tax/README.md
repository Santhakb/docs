# Withholding Tax

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart LR
    A["Supplier master WHT data"] --> B["Invoice or payment posting"]
    B --> C["WHT calculated"]
    C --> D["WHT payable account"]
    D --> E["Deposit and return"]
    E --> F["Reconciliation and certificates"]
```

| # | Topic | Summary |
|---|---|---|
| 01 | [WHT Fundamentals](01-wht-fundamentals.mdx) | Purpose of withholding tax |
| 02 | [Withholding Tax Types](02-withholding-tax-types.mdx) | Extended and classic WHT concepts |
| 03 | [WHT Codes](03-wht-codes.mdx) | Tax code creation |
| 04 | [WHT Tax Rates](04-wht-tax-rates.mdx) | Tax percentage and validity |
| 05 | [WHT Base Amount](05-wht-base-amount.mdx) | Amount on which tax is calculated |
| 06 | [Supplier WHT Data](06-supplier-wht-data.mdx) | Maintaining supplier tax information |
| 07 | [Invoice-Time WHT](07-invoice-time-wht.mdx) | Deduction during invoice posting |
| 08 | [Payment-Time WHT](08-payment-time-wht.mdx) | Deduction during payment |
| 09 | [WHT Exemptions](09-wht-exemptions.mdx) | Certificates and limits |
| 10 | [WHT Thresholds](10-wht-thresholds.mdx) | Minimum amounts and accumulation |
| 11 | [WHT Posting](11-wht-posting.mdx) | Tax liability accounting |
| 12 | [WHT Reporting](12-wht-reporting.mdx) | Tax reports and certificates |
| 13 | [WHT Reconciliation](13-wht-reconciliation.mdx) | Reconciling deductions and liabilities |
| 14 | [WHT Reversal](14-wht-reversal.mdx) | Correcting incorrect deductions |
| 15 | [WHT Troubleshooting](15-wht-troubleshooting.mdx) | Missing or incorrect WHT |
