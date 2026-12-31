# Source System Integration

## Overview
Each source system must be connected, prepared and identified in the target.

## Diagram
```mermaid
flowchart TD
 A["Prepare source notes and settings"] --> B["Set up connections RFC"] --> C["Define logical system"] --> D["Configure replication"] --> E["Test"]
```

## Points
- SAP sources commonly use SLT.
- Non-SAP sources need an interface or middleware that supplies data in the required structure.
- Check supported releases and required SAP Notes before starting.

## Review questions
- How can non-SAP sources connect?
- Why check releases first?

---
[Back to index](README.md)
