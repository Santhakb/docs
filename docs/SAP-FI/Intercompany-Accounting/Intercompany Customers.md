# Intercompany Customers

## Overview
A sister company that buys from you is maintained as a customer Business Partner.

## Diagram
```mermaid
flowchart TD
 BP["BP for Company B"] --> R["Customer roles"]
 BP --> T["Trading partner = B"]
 R --> A["Intercompany reconciliation account"]
```

## Points
- Use `BP`.
- A separate reconciliation account keeps internal receivables visible.
- Check sales area data for intercompany sales.

## Review questions
- Why use a separate reconciliation account?
- Where is trading partner set?

---
[Back to index](README.md)
