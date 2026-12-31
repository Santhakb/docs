# Master Data Mapping

## Overview
Sources often use different codes for the same object. Mapping translates them into central values.

## Diagram
```mermaid
flowchart LR
 A["Source A: CC 1000"] --> M["Mapping"] --> T["Central: CC IN01"]
 B["Source B: CC 0100"] --> M
```

## Mapping types
- **Key mapping** for object identifiers, such as customers.
- **Value mapping** for codes, such as document types.

MDG mapping capabilities are commonly used. Codes above are examples.

## Review questions
- What is key mapping?
- Why map before loading?

---
[Back to index](README.md)
