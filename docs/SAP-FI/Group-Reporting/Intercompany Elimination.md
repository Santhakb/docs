# Intercompany Elimination

## Overview
Internal balances and transactions are removed by rules.

## Diagram
```mermaid
flowchart TD
 R["Rule selects FS items and partner"] --> E["Generate elimination journals"] --> D["Post difference to defined item"]
```

## Examples
| Debit | Credit |
|---|---|
| Internal payable 100 | Internal receivable 100 |
| Internal revenue 500 | Internal cost 500 |

Unrealized profit in stock also needs removal.

## Review questions
- What happens to differences?
- Name two items eliminated.

---
[Back to index](README.md)
