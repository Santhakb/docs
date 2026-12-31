# Task Execution

## Overview
Users run or confirm tasks from the task list when predecessors are complete.

## Diagram
```mermaid
stateDiagram-v2
 [*] --> Open
 Open --> InProgress
 InProgress --> Completed
 InProgress --> Failed
 Failed --> InProgress
 Completed --> [*]
```

## Steps
1. Check predecessors.
2. Run a test where available.
3. Run the update.
4. Review the log or output.
5. Set or confirm status and attach evidence.

State names here are simplified.

## Review questions
- Why run in test mode?
- What follows a failed task?

---
[Back to index](README.md)
