# Embedded Analytics

## Overview
Embedded analytics reports directly on live S/4HANA data without first copying it to a warehouse.

## Diagram
```mermaid
flowchart LR
 T["Transaction tables"] --> V["CDS views"] --> Q["Queries"] --> F["Fiori apps"]
```

## Points
Good for operational, current reporting. A warehouse or SAP Datasphere may still suit long history and data from many systems.

## Review questions
- Is data copied first?
- When is a warehouse useful?

---
[Back to index](README.md)
