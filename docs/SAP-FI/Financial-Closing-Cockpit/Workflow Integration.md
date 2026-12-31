# Workflow Integration

## Overview
Workflow routes approvals and notifications during the close.

## Diagram
```mermaid
sequenceDiagram
 participant P as Preparer
 participant W as Workflow
 participant A as Approver
 P->>W: Submit task
 W->>A: Notify
 A->>W: Approve or reject
 W->>P: Result
```

## Points
Availability depends on the product and release. Set substitutes, and define what happens on rejection.

## Review questions
- Why set a substitute?
- What happens on rejection?

---
[Back to index](README.md)
