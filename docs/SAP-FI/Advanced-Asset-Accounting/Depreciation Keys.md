# Depreciation Keys

## Overview
A depreciation key defines how depreciation is calculated.

## Diagram
```mermaid
flowchart TD
 K["Depreciation key"] --> B["Base method"]
 K --> D["Declining balance method"]
 K --> P["Period control"]
 K --> M["Multilevel method"]
```

## Methods
| Method | Year 1 on 100,000 |
|---|---|
| Straight line, 5 years | 20,000 |
| Declining balance, 40% | 40,000 |

`AFAMA` maintains keys. LINR is a common straight-line key.

## Review questions
- What does period control decide?
- Which method charges more early on?

---
[Back to index](README.md)
