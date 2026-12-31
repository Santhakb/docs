# Posting Period Management

## Overview
Period control stops unwanted postings to closed periods while allowing authorized adjustments.

## Diagram
```mermaid
stateDiagram-v2
 [*] --> Open
 Open --> Restricted: Authorization group set
 Restricted --> Special: Adjustments in periods 13 to 16
 Special --> Closed
 Closed --> [*]
```

## Tools
| Task | T-code |
|---|---|
| Open and close FI periods | OB52 |
| Posting period variant | OBBO |
| Close material periods | MMPV |

Open the new year's periods early, and limit late adjustments to authorized users.

## Review questions
- What are special periods for?
- Why are MM periods handled separately?

---
[Back to index](README.md)
