# Automatic Account Determination

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart LR
    A["Business event"] --> B["Key and context"]
    B --> C["Determination table"]
    C --> D["G/L account"]
    D --> E["Accounting document"]
```

| # | Topic | Summary |
|---|---|---|
| 01 | [Account Determination Fundamentals](01-account-determination-fundamentals.mdx) | How SAP selects G/L accounts |
| 02 | [Automatic Account Assignment](02-automatic-account-assignment.mdx) | Configuration-driven selection |
| 03 | [Chart of Accounts](03-chart-of-accounts.mdx) | Account structure used for determination |
| 04 | [Account Groups](04-account-groups.mdx) | G/L account classification |
| 05 | [Reconciliation Accounts](05-reconciliation-accounts.mdx) | Customer and supplier integration |
| 06 | [Transaction Keys](06-transaction-keys.mdx) | Identifying accounting transaction types |
| 07 | [Valuation Classes](07-valuation-classes.mdx) | Material account determination |
| 08 | [Account Category Reference](08-account-category-reference.mdx) | Material and valuation class relationship |
| 09 | [Valuation Grouping Code](09-valuation-grouping-code.mdx) | Grouping valuation areas |
| 10 | [Account Modification](10-account-modification.mdx) | Further differentiation |
| 11 | [Account Determination in MM](11-account-determination-in-mm.mdx) | Inventory and GR/IR accounts |
| 12 | [Account Determination in SD](12-account-determination-in-sd.mdx) | Revenue and sales deduction accounts |
| 13 | [Tax Account Determination](13-tax-account-determination.mdx) | Input and output tax accounts |
| 14 | [Asset Account Determination](14-asset-account-determination.mdx) | Asset acquisition and depreciation accounts |
| 15 | [Bank Account Determination](15-bank-account-determination.mdx) | Bank and clearing accounts |
| 16 | [Exchange Difference Accounts](16-exchange-difference-accounts.mdx) | Currency gain and loss accounts |
| 17 | [Expense Account Determination](17-expense-account-determination.mdx) | Expense and cost postings |
| 18 | [Troubleshooting](18-troubleshooting.mdx) | Incorrect or missing G/L determination |
