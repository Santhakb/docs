# Sales Returns

## Overview
A return handles goods sent back by a customer. Stock comes in and the customer receives credit.

## Diagram
```mermaid
flowchart LR
 RO["Return order"] --> RD["Return delivery"] --> GR["Goods receipt"] --> CM["Credit billing"] --> FI["Dr Sales returns or Revenue, Dr Tax<br/>Cr Customer"]
```

## Movement types
| Type | Stock receiving the goods |
|---|---|
| 651 | Returns stock |
| 653 | Unrestricted |
| 655 | Quality inspection |
| 657 | Blocked |

Whether goods receipt posts value depends on the movement type and configuration. Order types such as RE, or a returns type from your best-practice package, are used.

## Review questions
- Which document reduces the customer's balance?
- Why receive into returns stock first?

---
[Back to index](README.md)
