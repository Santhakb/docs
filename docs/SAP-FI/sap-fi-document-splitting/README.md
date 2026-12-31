# Document Splitting

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart LR
    A["Document as entered"] --> B["Classification by document type"]
    B --> C["Splitting method and rules"]
    C --> D["Inheritance and passive splitting"]
    D --> E["Zero-balance clearing and defaults"]
    E --> F["General ledger view in ACDOCA"]
    F --> G["Balance sheet by profit center and segment"]
```

| # | Topic | Summary |
|---|---|---|
| 01 | [Document Splitting Fundamentals](01-document-splitting-fundamentals.mdx) | Purpose and business requirements |
| 02 | [Splitting Characteristics](02-splitting-characteristics.mdx) | Profit center and segment |
| 03 | [Splitting Method](03-splitting-method.mdx) | Rules for document splitting |
| 04 | [Business Transactions](04-business-transactions.mdx) | Classification of accounting transactions |
| 05 | [Business Transaction Variants](05-business-transaction-variants.mdx) | Different transaction scenarios |
| 06 | [Splitting Rules](06-splitting-rules.mdx) | Distributing document items |
| 07 | [Inheritance](07-inheritance.mdx) | Deriving characteristics from related items |
| 08 | [Passive Splitting](08-passive-splitting.mdx) | Carrying characteristics into later postings |
| 09 | [Zero-Balance Clearing](09-zero-balance-clearing.mdx) | Balancing by splitting characteristic |
| 10 | [Default Account Assignments](10-default-account-assignments.mdx) | Handling missing characteristics |
| 11 | [Document Types](11-document-types.mdx) | Document splitting behavior |
| 12 | [Vendor and Customer Transactions](12-vendor-and-customer-transactions.mdx) | Splitting subledger postings |
| 13 | [Tax Line Items](13-tax-line-items.mdx) | Splitting tax-related items |
| 14 | [Payment Transactions](14-payment-transactions.mdx) | Splitting payment postings |
| 15 | [G/L Integration](15-gl-integration.mdx) | Integration with Universal Journal |
| 16 | [Segment Reporting](16-segment-reporting.mdx) | Segment-level statements |
| 17 | [Troubleshooting](17-troubleshooting.mdx) | Missing characteristics and balancing issues |
