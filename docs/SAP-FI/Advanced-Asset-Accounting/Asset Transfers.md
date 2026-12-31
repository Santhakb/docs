# Asset Transfers

## Overview
A transfer moves value between assets, classes or company codes.

## Diagram
```mermaid
flowchart TD
 Q{"Transfer type"} --> C["Cost center change: master data update"]
 Q --> W["Within company code: ABUMN"]
 Q --> I["Intercompany: ABT1N"]
```

## Points
A change of cost center alone does not move asset value between assets. Intercompany transfer retires the asset in one company code and acquires it in another.

## Review questions
- When is no posting needed?
- What happens in an intercompany transfer?

---
[Back to index](README.md)
