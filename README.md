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

## Features
1. Login Page:
   -RBAC: Login & Logout
   Admin, IT Agent, Manager, Employee
   -JWT Auth
   -Registration
   -Forgot Password

2. Employee Dashboard
    - Employee dashboard.
    - Raise a new ticket.
    - Select ticket category.
    - Select Incident or Service Request.
    - Enter issue title and description.
    - Select priority, where permitted.
    - Select department and location.
    - Associate an IT asset with the ticket.
    - Upload screenshots, documents and attachments.
    - View all submitted tickets.
    - Track ticket progress.
    - View assigned support team.
    - Add comments to tickets.
    - Receive ticket status notifications.
    - Confirm issue resolution.
    - Request reopening if the issue persists.
    - Access a searchable Knowledge Base.
  
3. Ticket Management System
    - Unique ticket ID generation.
    - Create, view, update and manage tickets.
    - Ticket categorization.
    - Incident and Service Request classification.
    - Priority management.
    - Ticket status management.
    - Ticket assignment.
    - Ticket reassignment.
    - Ticket queue management.
    - Ticket escalation.
    - Internal and public comments.
    - File attachments.
    - Ticket history.
    - Search by ticket ID.
    - Filters by category, status, priority (SLA), department and date.
    - Sorting and pagination.
    - Bulk ticket updates for authorized agents.
    - Ticket reopening.
    - Duplicate ticket identification.
  
ticket statuses:
Status	               Meaning
Open	            Newly submitted
Assigned	        Assigned to a support team
In Progress	        Agent is investigating
Pending Approval	Awaiting manager approval (Service Request)
On Hold	            Work temporarily paused
Resolved	        Solution provided
Closed	Ticket      lifecycle completed (Problem solved)
Reopened	        Employee reports that the issue persists

4. Incident Management
    - Report an incident.
    - Incident categorization (Hardware, Software, Network, etc.).
    - Impact and urgency assessment (SLA Timer)
    - Priority calculation. (Critical, High, Med, Low)
    - Automatic incident assignment. (Auto Triage & CMDB tagging)
    - Immediate break/fix workflow.
    - L1/L2 support escalation, AMC.
    - Incident investigation.
    - Resolution notes.
    - Incident history.
    - SLA monitoring.
    - Link related incidents to a common problem.
  
5. Service Request Management (requests for new IT services or resources)
    - Request new hardware.
    - Request software installation.
    - Request application access.
    - Request email access.
    - Request printer or peripheral equipment.
    - Request other IT services.
    - Manager approval.
    - Approve or reject requests.
    - Record approval remarks.
    - Track approval history.
    - Route approved requests to the fulfillment team.
    - Track fulfillment progress.
    - Employee confirmation after fulfillment.
  
6. Problem Management (Eliminating the root cause - same type of incidents happening frequently)
   Eg: Suppose 20 employees report network failures in the same office, instead of treating all 20 tickets as unrelated issues, an agent    can link them to one common problem and investigate the underlying network infrastructure.
   
    - Create a problem record.
    - Link multiple related incidents to one problem.
    - Track recurring issues.
    - Root Cause Analysis (RCA).
    - Record investigation findings.
    - Assign problem owners.
    - Maintain known errors.
    - Document permanent solutions.
    - Track problem resolution.
  
7. Change Management (Eg: Changing a server, The change must be documented, evaluated, approved and scheduled before implementation)
    - Submit a Change Request.
    - Describe the proposed change.
    - Identify affected IT assets and services.
    - Assess risks and business impact.
    - Record implementation plans.
    - Record rollback plans.
    - Multi-level approval.
    - Change approval board management.
    - Schedule changes.
    - Detect schedule conflicts.
    - Track change implementation.
    - Record implementation results.
    - Maintain change history in DB.

8. CMDB — Configuration Management Database
    - Add new IT assets.
    - Edit asset information.
    - Delete/deactivate asset records using soft deletion.
    - Generate unique asset IDs.
    - Track asset serial numbers.
    - Categorize assets.
    - Assign assets to employees.
    - Track asset locations.
    - Track asset condition and status.
    - Associate tickets with assets.
    - Maintain asset history.
    - Track hardware and software lifecycle.
    - Record asset replacement and maintenance.
    - View asset-related incidents.
    - Maintain relationships between configuration items.

9. Agent Dashboard & Workbench
    - Agent-specific dashboard.
    - Assigned tickets.
    - Unassigned ticket queue.
    - Department-wise ticket queues.
    - Accept or reject assignment, if permitted.
    - Start investigation.
    - Update ticket status.
    - Add investigation notes.
    - Add internal comments.
    - Communicate with employees.
    - Upload resolution evidence.
    - Assign tickets to other agents.
    - Escalate tickets to L2.
    - Track pending work.
    - Track SLA deadlines.
    - Resolve tickets.
    - View personal workload.
    - Filter and sort tickets.
    - Bulk-update tickets.
    - Kanban board for ticket management.

10. Manager Approval Dashboard
    - View pending service requests.
    - View request details.
    - View employee information.
    - View requested asset or service.
    - Approve requests.
    - Reject requests.
    - Add approval remarks.
    - View previous decisions.
    - Track pending approvals.
    - Receive approval notifications.
    - View approval history.
   
11. SLA Management & Escalation
    - Define SLA policies.
    - Different SLAs for different priorities.
    - Track first response time.
    - Track resolution time.
    - Monitor approaching deadlines.
    - Detect SLA breaches.
    - Trigger escalation automatically.
    - Notify agents about approaching deadlines.
    - Notify managers about breached tickets.
    - SLA compliance reports.
    - Average resolution time calculation.
    - Pause SLA timers for approved waiting states, if NCL's policy permits.
   
12. Notification & Communication System
    - Ticket creation confirmation.
    - Ticket assignment notification.
    - Status change notification.
    - Approval request notification.
    - Approval/rejection notification.
    - Resolution notification.
    - Ticket closure notification.
    - SLA warning notification.
    - SLA breach notification.
    - Email notifications.
    - In-app notifications.
    - Real-time dashboard updates.
    - Notification history.
   
13. Knowledge Base FAQ Section
    - Frequently asked questions
    - Step-by-Step Troubleshooting guide
    - General Articles
   
14. Admin Dashboard
    - Total tickets.
    - Open tickets.
    - Resolved tickets.
    - Pending approvals.
    - Overdue tickets.
    - SLA breach statistics.
    - Incident vs Request statistics.
    - Department-wise ticket distribution.
    - Agent performance.
    - Average resolution time.
    - Ticket priority distribution.
    - User management.
    - Department management.
    - Agent management.
    - Asset management.
    - Queue management.
    - Workflow rule configuration.
    - SLA policy configuration.
    - Audit log access.
    - System configuration.
    - Reports and exports.

## Other advance features:
15. Audit Logs & Compliance
    - Record ticket creation.
    - Record ticket assignment.
    - Record status changes.
    - Record approval/rejection actions.
    - Record changes to asset details.
    - Record user actions.
    - Record timestamps.
    - Record the user who performed each action.
    - Maintain previous and new values.
    - Prevent ordinary users from modifying audit records.
    - Search and filter audit history.
    - Soft deletion instead of permanent deletion.
   
16. Search & Advanced Filtering PLUS File/Image upload
    - Search using ticket ID.
    - Search by employee name.
    - Search by asset ID.
    - Search by department.
    - Search by category.
    - Filter by ticket status.
    - Filter by priority.
    - Filter by date range.
    - Filter by assigned agent.
    - Save frequently used filters.
   
## System Protection & Security
- Role-based access control.
- Protected API endpoints.
- Password hashing.
- Secure session handling.
- Input validation.
- API rate limiting.
- File upload security.
- Audit logging.
- Soft deletes.
- Database backups.
- Error logging.
- Monitoring and alerts.
- Secure configuration management.

## Future Implementations
- Email-to-ticket integration: incoming support emails automatically create tickets.
- Automatic queue assignment based on category.
- Automatic priority calculation based on impact and urgency.
- Automatic escalation when SLA is breached.
- Duplicate incident detection.
- Automatic asset association.
- Real-time ticket synchronization.
- Scheduled reports.
- Automated reminders for pending approvals.

Developer:
Sneha, 3rd Year BTech Computer Science, MITS Gwalior
