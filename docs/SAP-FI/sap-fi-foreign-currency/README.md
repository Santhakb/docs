# Foreign Currency

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart LR
    A["Foreign currency transaction"] --> B["Translate at rate"]
    B --> C["Open item"]
    C --> D["Month end valuation"]
    D --> E["Unrealized difference"]
    C --> F["Settlement"]
    F --> G["Realized difference"]
```

| # | Topic | Summary |
|---|---|---|
| 01 | [Foreign Currency Fundamentals](01-foreign-currency-fundamentals.mdx) | Currency concepts in SAP |
| 02 | [Currency Types](02-currency-types.mdx) | Document, local and group currencies |
| 03 | [Currency Configuration](03-currency-configuration.mdx) | Decimal places and settings |
| 04 | [Exchange Rate Types](04-exchange-rate-types.mdx) | Different exchange rate purposes |
| 05 | [Exchange Rate Maintenance](05-exchange-rate-maintenance.mdx) | Maintaining conversion rates |
| 06 | [Exchange Rate Translation](06-exchange-rate-translation.mdx) | Converting transaction values |
| 07 | [Direct Quotation](07-direct-quotation.mdx) | Foreign currency in local currency |
| 08 | [Indirect Quotation](08-indirect-quotation.mdx) | Local currency in foreign currency |
| 09 | [Foreign Currency Invoices](09-foreign-currency-invoices.mdx) | Posting foreign currency transactions |
| 10 | [Foreign Currency Payments](10-foreign-currency-payments.mdx) | Settling foreign currency invoices |
| 11 | [Realized Exchange Differences](11-realized-exchange-differences.mdx) | Differences at settlement |
| 12 | [Unrealized Exchange Differences](12-unrealized-exchange-differences.mdx) | Differences from period-end valuation |
| 13 | [Foreign Currency Valuation](13-foreign-currency-valuation.mdx) | Revaluing open items and balances |
| 14 | [Exchange Gain/Loss Accounts](14-exchange-gain-loss-accounts.mdx) | Accounting for currency differences |
| 15 | [Month-End Valuation](15-month-end-valuation.mdx) | Period-end foreign currency accounting |
| 16 | [Foreign Currency Reporting](16-foreign-currency-reporting.mdx) | Reporting in different currencies |
