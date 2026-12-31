# Real-Time Replication

## Overview
After the initial load, new source postings are transferred on an ongoing basis, usually in near real time.

## Diagram
```mermaid
flowchart LR
 P["New posting"] --> S["SLT captures"] --> M["Map and validate"] --> T["Posted centrally"]
```

## Monitoring
- SLT status and latency.
- AIF message status.
- Open periods in the target.
- Volume peaks at month-end.

## Review questions
- What can delay replication?
- Which periods matter?

---
[Back to index](README.md)
