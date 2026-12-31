# Data Collection

## Overview
Subsidiary data is brought in from S/4HANA or from external systems.

## Diagram
```mermaid
flowchart TD
 S["S/4HANA journal"] --> R["Release or read data"]
 F["Flexible file upload"] --> R
 M["Manual entry"] --> R
 R --> V["Validate"]
```

## Points
The Data Monitor tracks tasks for each unit. Validate balances before moving on.

## Review questions
- Name three collection routes.
- Why validate early?

---
[Back to index](README.md)
