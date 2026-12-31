# Task Dependencies

## Overview
Dependencies make sure a task runs only when its predecessors are complete.

## Diagram
```mermaid
flowchart TD
 A["Post asset transactions"] --> B["Depreciation run"]
 C["Load exchange rates"] --> D["FX valuation"]
 B --> E["Financial statements"]
 D --> E
```

## Critical path
The longest chain of dependent tasks sets the earliest finish. Shorten it to speed up the close.

Avoid circular dependencies.

## Review questions
- What is the critical path?
- Why avoid circular links?

---
[Back to index](README.md)
