# Closing Logs

## Overview
Logs record what ran, when, by whom and with what result.

## Diagram
```mermaid
flowchart TD
 E["Execution"] --> J["Job log"]
 E --> A["Application log"]
 E --> S["Spool output"]
```

## Where to look
`SM37` job logs, `SP01` spool requests and `SLG1` application logs, depending on the program. Keep outputs according to your retention policy.

## Review questions
- Which log shows a background job?
- Why retain output?

---
[Back to index](README.md)
