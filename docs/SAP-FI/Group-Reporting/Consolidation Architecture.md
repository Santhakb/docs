# Consolidation Architecture

## Overview
Group Reporting takes data from the Universal Journal and external sources, and records consolidation data in ACDOCU.

## Diagram
```mermaid
flowchart LR
 A["ACDOCA"] --> U["ACDOCU<br/>consolidation journal"]
 F["File or API data"] --> U
 U --> R["Group reports"]
```

## Main dimensions
Consolidation unit, group, FS item, subitem, partner unit, version, fiscal year and period, and document type.

## Review questions
- Which table holds consolidation entries?
- What does a version allow?

---
[Back to index](README.md)
