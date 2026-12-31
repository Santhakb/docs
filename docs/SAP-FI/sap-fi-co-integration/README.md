# FI-CO Integration

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart LR
    A["FI posting with cost center"] --> B["Universal Journal ACDOCA"]
    B --> C["Cost center, order, profit center reports"]
    B --> D["Allocations and settlements"]
    D --> B
    B --> E["Margin analysis"]
```

| # | Topic | Summary |
|---|---|---|
| 01 | [FI-CO Integration Fundamentals](01-fi-co-integration-fundamentals.mdx) | Relationship between FI and CO |
| 02 | [Controlling Area](02-controlling-area.mdx) | Main CO organizational unit |
| 03 | [Company Code Assignment](03-company-code-assignment.mdx) | FI and CO organizational integration |
| 04 | [Cost Centers](04-cost-centers.mdx) | Responsibility areas for costs |
| 05 | [Profit Centers](05-profit-centers.mdx) | Business-unit profitability |
| 06 | [Internal Orders](06-internal-orders.mdx) | Tracking specific activities |
| 07 | [Primary Cost Elements](07-primary-cost-elements.mdx) | Expense-related cost postings |
| 08 | [Secondary Cost Elements](08-secondary-cost-elements.mdx) | Internal cost allocations |
| 09 | [Cost Center Accounting](09-cost-center-accounting.mdx) | Cost tracking and reporting |
| 10 | [Cost Allocations](10-cost-allocations.mdx) | Distributing costs |
| 11 | [Assessments](11-assessments.mdx) | Assessment cycles |
| 12 | [Distributions](12-distributions.mdx) | Allocating original cost elements |
| 13 | [Activity Types](13-activity-types.mdx) | Measuring internal activities |
| 14 | [Statistical Key Figures](14-statistical-key-figures.mdx) | Allocation bases |
| 15 | [Profitability Analysis](15-profitability-analysis.mdx) | CO-PA fundamentals |
| 16 | [Margin Analysis](16-margin-analysis.mdx) | Profitability by dimensions |
| 17 | [Cost Object Controlling](17-cost-object-controlling.mdx) | Products and orders |
| 18 | [Universal Journal](18-universal-journal.mdx) | Integration through ACDOCA |
| 19 | [FI-CO Reconciliation](19-fi-co-reconciliation.mdx) | Financial and controlling views |
| 20 | [Troubleshooting](20-troubleshooting.mdx) | Missing or invalid CO assignments |
