# Intercompany Clearing

## Overview
Clearing closes matching open items, by payment or netting.

## Diagram
```mermaid
flowchart LR
 R["A owes B 40,000<br/>B owes A 100,000"] --> N["Net: B pays A 60,000"] --> C["Clear items"]
```

## Tools
`F-32` customer clearing, `F-44` supplier clearing, `F.13` automatic clearing.

Netting needs agreement between entities and may be restricted by local law or exchange control rules.

## Review questions
- What is netting?
- Why check local rules?

---
[Back to index](README.md)
