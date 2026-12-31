# Error Handling

## Overview
Failed messages are held for correction and reprocessing, mainly in the Application Interface Framework.

## Diagram
```mermaid
flowchart TD
 E["Message fails"] --> A["Review in /AIF/ERR"] --> C["Find cause"] --> F["Fix mapping, master data or period"] --> R["Restart message"] --> S["Confirm document"]
```

## Common causes
| Error | Fix |
|---|---|
| Mapping missing | Add mapping |
| Account not in company code | Create it |
| Period closed | Open as authorized |
| Cost object missing | Create or remap |

## Review questions
- Where are errors monitored?
- What follows a fix?

---
[Back to index](README.md)
