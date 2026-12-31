# Parallel Accounting

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart TD
    A["One business transaction"] --> B["Universal Journal"]
    B --> C["Leading ledger 0L IFRS"]
    B --> D["Non-leading ledger L2 local GAAP"]
    B --> E["Extension ledger adjustments"]
    C --> F["Group reporting"]
    D --> G["Statutory reporting"]
```

| # | Topic | Summary |
|---|---|---|
| 01 | [Parallel Accounting Fundamentals](01-parallel-accounting-fundamentals.mdx) | Why multiple principles are needed |
| 02 | [Accounting Principles](02-accounting-principles.mdx) | IFRS, US GAAP and local GAAP |
| 03 | [Ledger Architecture](03-ledger-architecture.mdx) | Leading and non-leading ledgers |
| 04 | [Leading Ledger](04-leading-ledger.mdx) | Main accounting ledger |
| 05 | [Non-Leading Ledger](05-non-leading-ledger.mdx) | Additional accounting views |
| 06 | [Ledger Groups](06-ledger-groups.mdx) | Grouping ledgers for postings |
| 07 | [Accounting Principle Assignment](07-accounting-principle-assignment.mdx) | Connecting ledgers to accounting rules |
| 08 | [Ledger-Specific Postings](08-ledger-specific-postings.mdx) | Adjustments to selected ledgers |
| 09 | [Currency Settings](09-currency-settings.mdx) | Currency configuration by ledger |
| 10 | [Asset Accounting Integration](10-asset-accounting-integration.mdx) | Different depreciation values |
| 11 | [Depreciation Areas](11-depreciation-areas.mdx) | Different valuation views |
| 12 | [Foreign Currency Valuation](12-foreign-currency-valuation.mdx) | Ledger-specific valuation |
| 13 | [Financial Reporting](13-financial-reporting.mdx) | Reporting by ledger |
| 14 | [Reconciliation](14-reconciliation.mdx) | Comparing accounting views |
| 15 | [Period-End Closing](15-period-end-closing.mdx) | Closing individual ledger views |
