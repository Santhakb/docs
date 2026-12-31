# Currency Types by Ledger

## Overview
Currency types define which values are stored for each ledger and company code.

## Diagram
```mermaid
flowchart TD
 D["Document amount"] --> C10["10 Company code currency"]
 D --> C30["30 Group currency"]
 D --> X["Additional freely defined currency"]
```

## Common types
| Type | Meaning |
|---|---|
| 00 | Document currency |
| 10 | Company code currency |
| 30 | Group currency |

Each currency needs an exchange rate type and conversion settings. S/4HANA supports up to ten currency fields, subject to release and configuration.

## Review questions
- What is currency type 10?
- What determines conversion?

---
[Back to index](README.md)
