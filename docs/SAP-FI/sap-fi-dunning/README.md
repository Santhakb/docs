# Dunning

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart LR
    A["Overdue items"] --> B["Dunning procedure"]
    B --> C["Dunning run F150"]
    C --> D["Proposal and review"]
    D --> E["Dunning notice"]
    E --> F["Dunning history"]
    F --> C
```

| # | Topic | Summary |
|---|---|---|
| 01 | [Dunning Fundamentals](01-dunning-fundamentals.mdx) | Purpose of customer reminders |
| 02 | [Dunning Procedure](02-dunning-procedure.mdx) | Rules for reminder processing |
| 03 | [Dunning Levels](03-dunning-levels.mdx) | Different reminder stages |
| 04 | [Dunning Interval](04-dunning-interval.mdx) | Frequency of reminders |
| 05 | [Grace Period](05-grace-period.mdx) | Additional time before dunning |
| 06 | [Minimum Amount](06-minimum-amount.mdx) | Minimum overdue amount |
| 07 | [Dunning Charges](07-dunning-charges.mdx) | Fees for overdue payments |
| 08 | [Dunning Block](08-dunning-block.mdx) | Preventing reminders |
| 09 | [Customer Master Settings](09-customer-master-settings.mdx) | Dunning information in BP |
| 10 | [Dunning Area](10-dunning-area.mdx) | Organizational grouping for dunning |
| 11 | [Dunning Run](11-dunning-run.mdx) | Execute automatic dunning |
| 12 | [Dunning Proposal](12-dunning-proposal.mdx) | Review selected customers |
| 13 | [Dunning Notice](13-dunning-notice.mdx) | Generate reminder letters |
| 14 | [Dunning History](14-dunning-history.mdx) | Track previous reminders |
| 15 | [Dunning Reversal](15-dunning-reversal.mdx) | Correct incorrect dunning activities |
| 16 | [Dunning Troubleshooting](16-dunning-troubleshooting.mdx) | Why a customer is not selected |
