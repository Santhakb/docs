# Audit and Validation

## Overview
Validation checks prove that data is complete and consistent.

## Diagram
```mermaid
flowchart TD
 V["Validation rules"] --> Q{"Pass?"}
 Q -->|Yes| N["Next step"]
 Q -->|No| C["Correct and rerun"]
 C --> V
```

## Typical checks
- Assets equal liabilities plus equity.
- Profit agrees between statements.
- Cash agrees with the cash flow.
- Internal differences are within tolerance.

## Review questions
- Give two validation checks.
- What follows a failed check?

---
[Back to index](README.md)
