# Audit Trail

## Overview
The audit trail shows who did each task, when, and with what evidence.

## Diagram
```mermaid
flowchart TD
 T["Task"] --> U["User and time"]
 T --> S["Status changes"]
 T --> E["Attachments and logs"]
 T --> A["Approval"]
```

## Good practice
- Use individual user IDs.
- Do not share confirmations.
- Attach reconciliations and reports.
- Restrict template changes and review them.

## Review questions
- Why avoid shared IDs?
- What counts as evidence?

---
[Back to index](README.md)
