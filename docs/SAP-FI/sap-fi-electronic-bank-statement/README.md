# Electronic Bank Statement

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart LR
    A["Bank statement file"] --> B["Import FF_5"]
    B --> C["Interpretation"]
    C --> D["Area 1 G/L posting"]
    C --> E["Area 2 clearing"]
    C --> F["Post-processing FEBA"]
    D --> G["Bank reconciliation"]
    E --> G
```

| # | Topic | Summary |
|---|---|---|
| 01 | [EBS Fundamentals](01-ebs-fundamentals.mdx) | Purpose and architecture |
| 02 | [Bank Statement Formats](02-bank-statement-formats.mdx) | MT940, CAMT.053 and BAI2 |
| 03 | [House Banks](03-house-banks.mdx) | Company bank relationships |
| 04 | [Bank Account Configuration](04-bank-account-configuration.mdx) | Bank account and G/L assignment |
| 05 | [Account Symbols](05-account-symbols.mdx) | Map posting rules to G/L accounts |
| 06 | [Transaction Types](06-transaction-types.mdx) | Classify bank transactions |
| 07 | [External Transaction Codes](07-external-transaction-codes.mdx) | Interpret bank transaction codes |
| 08 | [Posting Rules](08-posting-rules.mdx) | Determine accounting postings |
| 09 | [Search Strings](09-search-strings.mdx) | Identify payment references |
| 10 | [Interpretation Algorithms](10-interpretation-algorithms.mdx) | Match bank statement items |
| 11 | [Customer Payment Matching](11-customer-payment-matching.mdx) | Incoming customer payments |
| 12 | [Supplier Payment Matching](12-supplier-payment-matching.mdx) | Outgoing supplier payments |
| 13 | [Bank Charges](13-bank-charges.mdx) | Post fees and charges |
| 14 | [Clearing Accounts](14-clearing-accounts.mdx) | Manage temporary bank postings |
| 15 | [Reprocessing](15-reprocessing.mdx) | Correct unmatched statement items |
| 16 | [Bank Reconciliation](16-bank-reconciliation.mdx) | Reconcile bank and SAP balances |
| 17 | [EBS Troubleshooting](17-ebs-troubleshooting.mdx) | Import and posting failures |
