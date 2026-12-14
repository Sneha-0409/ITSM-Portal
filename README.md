# ITSM-Portal


## ITSM Ticket Lifecycle Workflow

```mermaid
flowchart TD
    A["1. Ticket Submitted (Portal / Email)"]
    B["2. Auto-Triage & Queue Assignment"]
    C{"Ticket Type?"}

    D["Immediate Break / Fix"]
    E["Manager Approval"]

    F["3. Agent Investigation & Work"]
    G["4. Resolved (Awaiting User)"]
    H["5. Closed & Audited"]

    A --> B
    B --> C
    C -->|Incident| D
    C -->|Request| E
    D --> F
    E --> F
    F --> G
    G --> H
```
