# Advanced Payment Management

Every topic file contains a Mermaid diagram. Mermaid renders in Docusaurus (with the Mermaid theme), Nextra and most documentation tools, and in GitHub for `.md` files.

```mermaid
flowchart LR
    A["Payment requests"] --> B["Validation and routing"]
    B --> C["Approval"]
    C --> D["ISO 20022 file"]
    D --> E["Bank connectivity"]
    E --> F["Bank"]
    F --> G["Status and statements"]
    G --> H["Reconciliation and liquidity"]
```

| # | Topic | Summary |
|---|---|---|
| 01 | [APM Fundamentals](01-apm-fundamentals.mdx) | Purpose and architecture |
| 02 | [Centralized Payment Processing](02-centralized-payment-processing.mdx) | Central payment management |
| 03 | [Payment Factory](03-payment-factory.mdx) | Centralized payment operations |
| 04 | [Payment Request Management](04-payment-request-management.mdx) | Payment request processing |
| 05 | [Payment Processing](05-payment-processing.mdx) | Payment execution workflow |
| 06 | [Payment Approval](06-payment-approval.mdx) | Payment authorization |
| 07 | [Payment Routing](07-payment-routing.mdx) | Routing payments to banks |
| 08 | [Bank Account Management](08-bank-account-management.mdx) | Central bank account administration |
| 09 | [Payment Formats](09-payment-formats.mdx) | ISO 20022 and bank formats |
| 10 | [Payment Status Management](10-payment-status-management.mdx) | Track payment lifecycle |
| 11 | [Payment Reconciliation](11-payment-reconciliation.mdx) | Match payment and bank information |
| 12 | [Bank Connectivity](12-bank-connectivity.mdx) | Connect SAP with banks |
| 13 | [Payment Security](13-payment-security.mdx) | Secure payment authorization |
| 14 | [Payment Monitoring](14-payment-monitoring.mdx) | Monitor payment processing |
| 15 | [Exception Handling](15-exception-handling.mdx) | Handle rejected payments |
| 16 | [Liquidity Integration](16-liquidity-integration.mdx) | Cash and liquidity management |
| 17 | [Multi-Currency Payments](17-multi-currency-payments.mdx) | Process different currencies |
| 18 | [Multi-Bank Management](18-multi-bank-management.mdx) | Manage several banking relationships |
