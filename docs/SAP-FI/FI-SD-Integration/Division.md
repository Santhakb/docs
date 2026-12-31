# Division

## Overview
A division represents a product line or business unit, such as motorcycles or spare parts. It is used in the sales area and can help derive the business area or segment reporting.

## Diagram
```mermaid
flowchart TD
 M["Material master"] -->|"has a division"| D["Division"]
 D --> SA["Sales area"]
 D --> BA["Business area derivation"]
 D --> R["Reporting by product line"]
```

## Configuration
| Task | T-code |
|---|---|
| Define division | OVXB |
| Assign to sales organization | OVXA |

## Example
A vehicle company may use division 01 for cars and division 02 for spare parts, then compare revenue for each.

## Review questions
- Where is a material's division maintained?
- How does division differ from distribution channel?

---
[Back to index](README.md)
