# Central Finance Fundamentals

## Overview
Central Finance is an S/4HANA deployment option that replicates accounting data from one or more source ERP systems into a central S/4HANA system, while sources keep running their operations.

## Diagram
```mermaid
flowchart LR
 S1["SAP ECC"] --> C["Central Finance<br/>S/4HANA"]
 S2["S/4HANA source"] --> C
 S3["Non-SAP ERP"] --> C
 C --> R["Group reporting and analysis"]
```

## Benefits
- A common view across systems.
- Harmonized accounts and master data.
- A step toward S/4HANA without moving every system at once.
- A base for central processes such as central payments.

## Review questions
- Do source systems stop operating?
- Name two benefits.

---
[Back to index](README.md)
