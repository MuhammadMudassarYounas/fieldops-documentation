# 04 User Roles & Permissions

| Document information | Details                                                                                 |
| -------------------- | --------------------------------------------------------------------------------------- |
| Document ID          | FO360-SEC-001                                                                           |
| Version              | 1.2                                                                                     |
| Status               | Draft for review                                                                        |
| Parent documents     | [FO360-BRD-001](/business-requirements/brd), [FO360-FRS-001](/functional-requirements/) |
| Intended audience    | Business owners, Salesforce administrators, architects, QA                              |

::: info Status: In progress
The permission model is drafted and awaiting review. Items marked **Open question** need a client decision before build.
:::

## Purpose

This document defines **who can see and do what** in FieldOps 360: for every role, object, field, record and action. It delivers SC-013, NFR-001 and BP-010, and the access principles in [BRD section 5.2](/business-requirements/brd#_5-2-user-access-principles).

## Security principles

| ID     | Principle                                                                                                                                 |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| SP-001 | **Least privilege.** Every user starts with no access and receives only what their role needs.                                            |
| SP-002 | **Permission sets, not profiles.** Everyone shares one minimum-access profile; all access comes from permission set groups.               |
| SP-003 | **Private by default.** Operational records (requests, work orders, expenses) are private and opened up only by defined rules.            |
| SP-004 | **Technicians see their own jobs.** Access to a work order is granted when the job is assigned and removed when it is reassigned.         |
| SP-005 | **No deleting of business records.** Requests, work orders, expenses and SLA breaches are cancelled, never deleted (FR-GEN-023).          |
| SP-006 | **Separation of duties.** Nobody approves their own expense (VR-EXP-005).                                                                 |
| SP-007 | **Sensitive actions need explicit permission.** Approving, closing, setting Critical priority and similar actions use custom permissions. |
| SP-008 | **Every access rule is tested.** Each rule has an access test case before release.                                                        |

## How Salesforce decides access

Access is checked in layers. A user needs every layer to allow an action.

```mermaid
flowchart LR
    A[Licence and profile<br/>can log in, app access] --> B[Object permissions<br/>create, read, edit, delete]
    B --> C[Field-level security<br/>which fields are visible or editable]
    C --> D[Record access<br/>org-wide defaults, role hierarchy, sharing]
    D --> E[Business rules<br/>validation rules and custom permissions]
```

| Layer                 | Defined in                                   |
| --------------------- | -------------------------------------------- |
| Personas and licences | [Personas and permission sets](./personas)   |
| Object permissions    | [Object access matrix](./object-access)      |
| Field-level security  | [Field access](./field-access)               |
| Record access         | [Record access and sharing](./record-access) |
| Actions               | [Action permissions](./action-permissions)   |
| Verification          | [Access test cases](./access-tests)          |

## Open questions

| ID         | Question                                                                                                                                                                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OQ-SEC-001 | Should coordinators see requests and work orders for **all** regions, or only their own region?                                                                                                                                                         |
| OQ-SEC-002 | What may customers see in a portal (depends on OQ-REQ-001): only their own requests, or all of their company's?                                                                                                                                         |
| OQ-SEC-003 | Should the Finance Manager see customer contact details (email and phone), or only company-level data?                                                                                                                                                  |
| OQ-SEC-004 | Do vendors log in to Salesforce (partner portal), or are they managed only by the Vendor Manager?                                                                                                                                                       |
| OQ-SEC-005 | May technicians see every expense on their assigned jobs, including other people's? The current design allows it, because expenses inherit access from the work order. Hiding them needs a separate sharing model and replaces the Actual cost roll-up. |

Related open questions from the FRS: OQ-TEC-001 (technician licences) and OQ-REQ-001 (customer portal).

## Document history

| Version | Date       | Author                    | Change                                                                                                                                                             |
| ------- | ---------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1.0     | 2026-12-23 | FieldOps 360 Project Team | Initial draft                                                                                                                                                      |
| 1.1     | 2026-12-24 | FieldOps 360 Project Team | Permission sets now grant exactly what the object access matrix states; master records are Public Read/Write; administrator group name corrected; OQ-SEC-005 added |
| 1.2     | 2026-12-24 | FieldOps 360 Project Team | Permission set `FO360_Asset_Decommission` added: it carries `FO360_Decommission_Asset` and the Decommission flow, for Operations Managers and administrators       |
