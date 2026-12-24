# Record access and sharing

Object permissions say what a user may do with a kind of record. Record access decides **which individual records** they reach.

## Organisation-wide defaults

The organisation-wide default (OWD) is the starting access to records a user does not own.

| Object                    | Internal default     | External default     | Reason                                                                  |
| ------------------------- | -------------------- | -------------------- | ----------------------------------------------------------------------- |
| Customer                  | Public Read/Write    | Private              | All staff need to look customers up; edits limited by object permission |
| Contact                   | Controlled by Parent | Private              | Follows the customer                                                    |
| Property                  | Public Read/Write    | Private              | Staff need to find properties                                           |
| Service location          | Controlled by Parent | Controlled by Parent | Part of the property                                                    |
| Asset                     | Public Read/Write    | Private              | Technicians check asset history                                         |
| Maintenance request       | **Private**          | Private              | Operational data (SP-003)                                               |
| Work order                | **Private**          | Private              | Technicians see only their jobs (SP-004)                                |
| Work order checklist item | Controlled by Parent | Controlled by Parent | Part of the work order                                                  |
| Expense                   | Controlled by Parent | Controlled by Parent | Follows the work order; approvers use View All                          |
| Technician                | Public Read/Write    | Private              | Coordinators choose technicians                                         |
| Technician skill, absence | Controlled by Parent | Controlled by Parent | Part of the technician                                                  |
| Maintenance plan          | Public Read/Write    | Private              | Reference data                                                          |
| SLA policy                | Public Read Only     | Private              | Reference data                                                          |
| SLA breach                | Controlled by Parent | Controlled by Parent | Follows the request                                                     |
| Vendor                    | Public Read/Write    | Private              | Coordinators choose vendors                                             |

Public Read/Write does not let everyone edit: only personas with Edit in the [object access matrix](./object-access) can. With Public Read Only, those personas could not edit records owned by someone else, for example a coordinator updating a customer or a technician updating an asset's status.

"Grant access using hierarchies" stays on for all custom objects.

## Role hierarchy

The role hierarchy lets managers see the records of people below them.

```mermaid
flowchart TD
    BO[Business Owner] --> OM[Operations Manager]
    BO --> FM[Finance Manager]
    OM --> SC[Service Coordinator]
    OM --> VM[Vendor Manager]
    SC --> FT[Field Technician]
```

| Effect                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------ |
| Operations Managers and the Business Owner see every request and work order owned by coordinators and technicians. |
| Technicians, at the bottom, get **no** access to other people's records through the hierarchy.                     |
| The hierarchy is kept flat. It reflects access needs, not the HR organisation chart.                               |

## Sharing rules

| ID     | Object              | Records                          | Shared with               | Access     | Reason                                               |
| ------ | ------------------- | -------------------------------- | ------------------------- | ---------- | ---------------------------------------------------- |
| SR-001 | Maintenance request | All (owned by any internal role) | Role: Service Coordinator | Read/Write | Coordinators work every request (pending OQ-SEC-001) |
| SR-002 | Work order          | All (owned by any internal role) | Role: Service Coordinator | Read/Write | Coordinators manage every job (pending OQ-SEC-001)   |
| SR-003 | Work order          | All                              | Role: Vendor Manager      | Read Only  | Vendor Manager coordinates subcontracted work        |
| SR-004 | Maintenance request | All                              | Role: Finance Manager     | Read Only  | Cost review in context                               |

If OQ-SEC-001 decides that coordinators see only their own region, SR-001 and SR-002 become one rule per region, based on the property's service region.

## Technician access to their jobs

Technicians receive access to a work order **only while assigned to it** (SP-004, FR-WO-005.3).

| ID     | When                                  | System action                                                                                |
| ------ | ------------------------------------- | -------------------------------------------------------------------------------------------- |
| AS-001 | A technician is assigned              | Share the work order Read/Write with the technician's user (reason: _Technician assignment_) |
| AS-002 | Same moment                           | Share the source request Read Only with the technician                                       |
| AS-003 | The job is reassigned                 | Remove both shares from the previous technician; add them for the new one (FR-TEC-006.7)     |
| AS-004 | The work order is Closed or Cancelled | Keep Read Only access for history; remove Write access                                       |

This is built with **Apex managed sharing**, because the rules depend on the assignment, which declarative sharing rules cannot express. Managed shares survive owner changes, and the reason makes them auditable.

Checklist items and expenses follow the work order (Controlled by Parent), so technicians reach them through the same share. This means a technician can see **every** expense on their assigned jobs, not only the ones they submitted (OQ-SEC-005).

## Ownership

| Record              | Owner on creation                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------- |
| Maintenance request | The coordinator who logged it                                                                                  |
| Work order          | The coordinator who created it; generated preventive work orders are owned by a "Preventive Maintenance" queue |
| Expense             | Follows the work order (master–detail)                                                                         |

## Customers and vendors (future)

External users never get access through the role hierarchy or internal sharing rules. If portals are introduced (OQ-REQ-001, OQ-SEC-002, OQ-SEC-004), sharing sets will give customers access to their own company's requests only, defined in a later version of this document.
