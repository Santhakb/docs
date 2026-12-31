# Account Assignment Groups

## Overview
Account assignment groups classify customers and materials so that VKOA can choose different accounts for different sales.

## Diagram
```mermaid
flowchart LR
 C["Customer AAG<br/>BP sales area, billing data"] --> V["VKOA"]
 M["Material AAG<br/>Material master, sales org 2"] --> V
 V --> G["G/L account"]
```

## Examples
| Customer group | Material group |
|---|---|
| 01 Domestic | 01 Trading goods |
| 02 Export | 02 Services |
| 03 Affiliate | 03 Finished goods |

Codes depend on your system configuration.

## Check
If billing fails to find an account, confirm both fields are filled on the billing document item and header.

## Review questions
- Where is the customer account assignment group maintained?
- Why use groups and not individual customers?

---
[Back to index](README.md)
