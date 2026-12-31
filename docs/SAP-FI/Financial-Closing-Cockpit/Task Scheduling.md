# Task Scheduling

## Overview
Scheduling sets when tasks start, using dates relative to the closing key date.

## Diagram
```mermaid
flowchart LR
 K["Key date: period end"] --> A["Day -2: preparations"] --> B["Day +1: subledgers"] --> C["Day +3: GL and reports"]
```

## Points
- Use the factory calendar to handle holidays.
- Consider time zones.
- Schedule heavy jobs away from peak hours.

## Review questions
- What is a relative date?
- Why use a factory calendar?

---
[Back to index](README.md)
