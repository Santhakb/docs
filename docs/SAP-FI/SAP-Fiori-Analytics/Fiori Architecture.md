# Fiori Architecture

## Overview
The browser runs SAPUI5 or Fiori elements apps, which call OData services on the backend.

## Diagram
```mermaid
flowchart LR
 B["Browser<br/>SAPUI5 app"] --> G["SAP Gateway<br/>OData service"] --> A["ABAP backend<br/>CDS views"] --> H["SAP HANA"]
```

## Points
- The frontend server can be embedded in S/4HANA or separate.
- Services are activated with `/IWFND/MAINT_SERVICE` for OData V2; V4 services are published differently.
- Authorizations are checked in the backend as well as in the launchpad.

## Review questions
- What is OData?
- Where is data processed?

---
[Back to index](README.md)
