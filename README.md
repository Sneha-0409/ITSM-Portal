# ITSM-Portal


## ITSM Ticket Lifecycle Workflow

```mermaid
flowchart TD
    A["1. Ticket<br/> Submitted<br/>Portal / Email"]
    B["2. Auto-Triage<br/>& Queue<br/> Assignment"]
    C{"Ticket Type?"}

    D["Immediate<br/>Break / Fix"]
    E["Manager<br/>Approval"]

    F["3. Agent<br/> Investigation<br/>& Work"]
    G["4. Resolved<br/>(Awaiting User)"]
    H["5. Closed<br/>& Audited"]

    A --> B
    B --> C

    C -->|Incident| D
    C -->|Request| E

    D --> F
    E --> F

    F --> G
    G --> H

    classDef process fill:#ffffff,stroke:#2563eb,stroke-width:2px,color:#1e293b
    classDef decision fill:#eff6ff,stroke:#3b82f6,stroke-width:2px,color:#1e293b
    classDef final fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e293b

    class A,B,D,E,F,G process
    class C decision
    class H final
```

