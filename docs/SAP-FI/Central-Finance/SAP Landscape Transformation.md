# SAP Landscape Transformation Replication Server

## Overview
SLT captures table changes in the source and transfers them to the target.

## Diagram
```mermaid
sequenceDiagram
 participant S as Source table
 participant L as Logging table
 participant R as SLT server
 participant T as Central Finance
 S->>L: Database trigger records change
 R->>L: Read changes
 R->>T: Transfer data
```

## Points
- Configured with transaction `LTRC` (and `LTR` for configuration access).
- Mass transfer IDs identify replication configurations.
- Monitor load and replication status regularly.

## Review questions
- How are changes captured?
- Which transaction monitors SLT?

---
[Back to index](README.md)
