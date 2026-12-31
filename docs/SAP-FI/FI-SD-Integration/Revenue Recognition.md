# Revenue Recognition

## Overview
Revenue recognition decides **when** revenue appears in the accounts. Under IFRS 15 and Ind AS 115 it follows the transfer of control, which may differ from the billing date. S/4HANA handles complex cases with **Revenue Accounting and Reporting (RAR)**; the classic SD revenue recognition is not available there.

## Diagram
```mermaid
flowchart TD
 A["1. Identify contract"] --> B["2. Identify performance obligations"]
 B --> C["3. Determine transaction price"]
 C --> D["4. Allocate price to obligations"]
 D --> E["5. Recognize revenue when satisfied"]
```

## Example
A 12-month service contract of 12,000 is billed in advance. Revenue is recognized at 1,000 per month.

| Event | Debit | Credit |
|---|---|---|
| Billing (tax ignored) | Customer 12,000 | Deferred revenue 12,000 |
| Each month | Deferred revenue 1,000 | Revenue 1,000 |

## Review questions
- Why can billing and revenue dates differ?
- What is deferred revenue?

---
[Back to index](README.md)
