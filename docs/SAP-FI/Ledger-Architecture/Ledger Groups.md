# Ledger Groups

## Overview
A ledger group is a set of ledgers used to direct postings and functions. SAP also creates a group for each ledger with the same name.

## Diagram
```mermaid
flowchart TD
 G["Ledger group LOC"] --> A["2L"]
 G --> B["3L"]
 NB["No group entered"] --> ALL["All standard ledgers"]
```

## Representative ledger
Each group has a representative ledger, used to determine the posting period for the group's postings. If the group includes the leading ledger, that is the representative ledger.

Group names here are examples.

## Review questions
- Why use a ledger group?
- What is the representative ledger for?

---
[Back to index](README.md)
