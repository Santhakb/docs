# Credit Management

## Overview
Credit management limits the risk of customers not paying. S/4HANA uses **SAP Credit Management (FIN-FSCM-CR)**, with credit data held on the Business Partner.

## Diagram
```mermaid
flowchart TD
 O["Sales order saved"] --> E["Exposure = open orders + deliveries + billing + receivables"]
 E --> Q{"Within credit limit?"}
 Q -->|Yes| OK["Continue to delivery"]
 Q -->|No| BL["Credit block"]
 BL --> RV["Credit team releases or rejects"]
```

## Key items
| Item | Purpose |
|---|---|
| UKM_BP | Credit profile, limit and score |
| Credit segment | Area where a limit applies |
| VKM1 or VKM3 | Review blocked SD documents |

## Example
Limit 100,000, exposure 90,000, new order 15,000. Total 105,000 exceeds the limit, so the order is blocked if the check rule requires it.

## Review questions
- What is credit exposure?
- At which points can a credit check run?

---
[Back to index](README.md)
