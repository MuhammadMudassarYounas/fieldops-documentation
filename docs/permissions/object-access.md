# Object access matrix

What each persona can do with each kind of record. Object names are business names; their Salesforce API names are defined in [05 Data Architecture](/data-architecture/).

## Legend

| Code | Meaning                                                         |
| ---- | --------------------------------------------------------------- |
| C    | Create                                                          |
| R    | Read                                                            |
| E    | Edit                                                            |
| D    | Delete                                                          |
| VA   | View All: read every record, regardless of sharing              |
| MA   | Modify All: edit and delete every record, regardless of sharing |
| —    | No access                                                       |

Object permissions say what a user _may_ do. [Record access](./record-access) then decides _which_ records.

## Matrix

| Object                    | Ops Manager | Coordinator | Technician | Vendor Mgr | Finance Mgr | Admin      |
| ------------------------- | ----------- | ----------- | ---------- | ---------- | ----------- | ---------- |
| Customer                  | C R E VA    | C R E       | R          | R          | R           | C R E D MA |
| Contact                   | C R E VA    | C R E       | R          | R          | R           | C R E D MA |
| Property                  | C R E VA    | C R E       | R          | R          | R           | C R E D MA |
| Service location          | C R E       | C R E       | R          | R          | R           | C R E D MA |
| Asset                     | C R E VA    | C R E       | R E        | R          | R           | C R E D MA |
| Maintenance request       | C R E VA    | C R E       | R          | —          | R           | C R E MA   |
| Work order                | C R E VA    | C R E       | R E        | R          | R VA        | C R E MA   |
| Work order checklist item | C R E       | C R E       | R E        | —          | —           | C R E D MA |
| Technician                | R E VA      | R           | R          | —          | R           | C R E D MA |
| Technician skill          | C R E       | R           | R          | —          | —           | C R E D MA |
| Technician absence        | C R E D     | C R E D     | R          | —          | —           | C R E D MA |
| Maintenance plan          | C R E VA    | R           | R          | —          | R           | C R E D MA |
| Plan checklist template   | C R E D     | R           | R          | —          | R           | C R E D MA |
| SLA policy                | R           | R           | —          | —          | R           | C R E D MA |
| SLA breach                | R E VA      | R           | —          | —          | R           | R E VA     |
| Vendor                    | R E         | R           | —          | C R E VA   | R           | C R E D MA |
| Expense                   | C R E VA    | C R E       | C R E      | R          | R E VA      | C R E MA   |

## Rules behind the matrix

| Rule                                                                                                                                      | Source               |
| ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| No business persona can delete requests, work orders, expenses or SLA breaches. Even administrators cannot delete SLA breaches.           | SP-005, FR-SLA-005.3 |
| Technicians have Edit on work orders, but record access limits this to assigned jobs and validation VR-WO-005 limits what they change.    | SP-004, FR-WO-005.3  |
| Technicians have Edit on assets only to update status after a job (FR-WO-006.3); field-level security makes other asset fields read-only. | FR-WO-006.3          |
| Coordinators can create and delete technician absences, because they record leave (FR-TEC-003.2).                                         | FR-TEC-003.2         |
| Only administrators change SLA policies (FR-SLA-001.1).                                                                                   | FR-SLA-001           |
| Operations Managers have Edit on vendors only to approve or suspend them; field-level security makes other vendor fields read-only.       | FR-VEN-001.2         |
| Operations Managers have Edit on SLA breaches only to record the breach reason.                                                           | FR-SLA-005.3         |
| Finance Manager has View All on work orders and expenses, to review all costs (FR-EXP-003).                                               | FR-EXP-003           |
| Delete on master records (customers, properties, assets, plans) is for administrators only, for data clean-up before go-live.             | SP-001               |
