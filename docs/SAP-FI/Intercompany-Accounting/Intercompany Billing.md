# Intercompany Billing

## Overview
The delivering company creates an internal invoice to the selling company.

## Diagram
```mermaid
flowchart TD
 D["Delivery"] --> C["Customer invoice F2"]
 D --> I["Intercompany invoice IV"]
 I --> P["Payable posted in receiving company<br/>for example by IDoc"]
```

## Points
- Billing type `IV` is the usual standard internal invoice.
- A separate internal price condition sets the amount.
- Automatic supplier invoice posting needs extra configuration.

## Review questions
- What is billing type IV?
- Is the payable always automatic?

---
[Back to index](README.md)
