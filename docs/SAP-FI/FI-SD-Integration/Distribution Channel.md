# Distribution Channel

## Overview
A distribution channel is the way goods reach customers, such as wholesale, retail or online. It can drive different prices, master data and revenue accounts.

## Diagram
```mermaid
flowchart LR
 SO["Sales Org"] --> W["10 Wholesale"] --> C1["Dealers"]
 SO --> R["20 Retail"] --> C2["Stores"]
 SO --> E["30 Online"] --> C3["Consumers"]
```

## Configuration
| Task | T-code |
|---|---|
| Define channel | OVXI |
| Assign to sales organization | OVXK |

## FI relevance
The channel can be used in pricing and in reporting such as margin analysis. It is not a company code object.

## Review questions
- Give two examples of distribution channels.
- How can a channel affect price?

---
[Back to index](README.md)
