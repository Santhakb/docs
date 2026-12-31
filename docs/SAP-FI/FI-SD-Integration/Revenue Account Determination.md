# Revenue Account Determination

## Overview
SAP picks the revenue G/L account automatically during billing using the condition technique, configured in `VKOA`.

## Diagram
```mermaid
flowchart TD
 B["Billing item"] --> K["Criteria: chart of accounts, sales org,<br/>customer group, material group, account key"]
 K --> T["VKOA condition tables<br/>most specific first"]
 T --> G["Revenue G/L account"]
```

## Building blocks
| Item | Example |
|---|---|
| Application | V |
| Condition type | KOFI |
| Account determination procedure | KOFI00 |
| Account key | ERL revenue, ERS sales deductions, ERF freight |

The account key is assigned to condition types in the pricing procedure.

## Example
| Customer group | Material group | Key | G/L |
|---|---|---|---|
| Domestic | Finished goods | ERL | 400000 |
| Export | Finished goods | ERL | 400100 |

Account numbers are examples only.

## Review questions
- What five inputs commonly drive VKOA?
- What does account key ERL represent?

---
[Back to index](README.md)
