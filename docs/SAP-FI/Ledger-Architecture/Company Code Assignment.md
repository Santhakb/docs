# Company Code Assignment

## Overview
Ledger settings are activated per company code, including currencies and, for non-leading ledgers, variants.

## Diagram
```mermaid
flowchart TD
 L["Ledger 2L"] --> C["Company code 1000"]
 C --> A["Currencies"]
 C --> F["Fiscal year variant"]
 C --> P["Posting period variant"]
```

## Points
- The leading ledger applies to all company codes.
- A non-leading ledger can be used only where needed.
- Adding a ledger to a company code that already has data needs a migration or project procedure, so plan it early.

## Review questions
- Must every company code use every non-leading ledger?
- Why plan ledger setup early?

---
[Back to index](README.md)
