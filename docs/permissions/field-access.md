# Field access

Field-level security (FLS) controls which fields each persona can see or edit. Fields not listed here follow the object permission: editable where the persona has Edit on the object, read-only otherwise.

## Legend

| Code | Meaning              |
| ---- | -------------------- |
| E    | Visible and editable |
| R    | Visible, read-only   |
| —    | Hidden               |

## System-calculated fields

These are **read-only for everyone**, including administrators, because the system sets them.

| Object              | Fields                                                                                   |
| ------------------- | ---------------------------------------------------------------------------------------- |
| All                 | Reference numbers, created by/date, last modified by/date                                |
| Maintenance request | Status, SLA policy, Response due, Resolution due, SLA status                             |
| Work order          | Status, Lead technician, Actual start, Actual end, Actual cost, Verified by, Verified at |
| Asset               | Warranty status, Last service date, Next planned date                                    |
| Maintenance plan    | Next due date                                                                            |
| Expense             | Status, Approved by, Approved at                                                         |

Status fields change only through the actions on the record (for example **Approve** or **Complete**), which check the status model.

## Sensitive fields

| Object / field                             | Ops Manager | Coordinator |            Technician            | Vendor Mgr |  Finance Mgr   | Why                                                   |
| ------------------------------------------ | :---------: | :---------: | :------------------------------: | :--------: | :------------: | ----------------------------------------------------- |
| Work order — Estimated cost                |      E      |      E      |                —                 |     —      |       R        | Cost data is restricted (BRD section 10)              |
| Work order — Actual cost                   |      R      |      R      |                —                 |     —      |       R        | Restricted                                            |
| Expense — Amount                           |      E      |      E      | E (on assigned jobs, OQ-SEC-005) |     R      |       R        | Technicians enter their own expenses                  |
| Expense — Rejection reason                 |      E      |      R      |                R                 |     —      |       E        | Set by approvers                                      |
| Customer — Tax / VAT number                |      R      |      R      |                —                 |     —      |       R        | Not needed for field work                             |
| Customer — SLA tier                        |      E      |      R      |                —                 |     —      |       R        | Contract terms set by management                      |
| Contact — Email, Mobile                    |      E      |      E      |                R                 |     R      | R (OQ-SEC-003) | Technicians may need to call the site contact         |
| Property — Access instructions             |      E      |      E      |                R                 |     —      |       —        | Needed on site, not by finance                        |
| Request — Priority                         |      E      |      E      |                R                 |     —      |       R        | Critical needs a custom permission (FR-REQ-004.2)     |
| Request — Reason, Reason comment           |      E      |      E      |                R                 |     —      |       R        | Set on reject or cancel                               |
| Technician — Employee ID, Max jobs per day |      E      |      R      |             R (own)              |     —      |       R        | HR-style data                                         |
| Technician — Mobile                        |      R      |      R      |                R                 |     —      |       —        | Coordinators call technicians                         |
| Vendor — Rating, Insurance expiry          |      R      |      R      |                —                 |     E      |       R        | Vendor management data                                |
| Vendor — Status                            |      E      |      R      |                —                 |     E      |       R        | Approving and suspending needs `FO360_Approve_Vendor` |
| Vendor — all other fields                  |      R      |      R      |                —                 |     E      |       R        | Vendor Manager maintains vendors                      |
| SLA breach — Breach reason                 |      E      |      R      |                —                 |     —      |       R        | Explained by managers (FR-SLA-005.3)                  |
| Asset — all fields except Status           |      E      |      E      |                R                 |     R      |       R        | Technicians only update status                        |

## Customer-facing content

When a customer portal is added (OQ-REQ-001), customers must **never** see: costs, expenses, internal comments, hold or decline reasons, technician employee data, or SLA breach reasons (FR-GEN-042).
