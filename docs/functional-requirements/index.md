# 03 Functional Requirements Specification

| Document information | Details                                     |
| -------------------- | ------------------------------------------- |
| Document ID          | FO360-FRS-001                               |
| Version              | 1.5                                         |
| Status               | Draft for review                            |
| Parent document      | [FO360-BRD-001](/business-requirements/brd) |
| Intended audience    | Business analysts, Salesforce team, QA      |

::: info Status: In progress
The Functional Requirements Specification is drafted and awaiting review. Items marked **Open question** need a client decision before build.
:::

## Purpose

The [Business Requirements Document](/business-requirements/brd) says **what** the business needs. This specification says exactly **how the system behaves**: every screen, field, button, validation, status change, notification and expected system response.

It is the contract between the business and the build team. Developers build to it, and QA tests against it.

## How to read this specification

Each module page has the same parts:

| Part                     | What it contains                                                    |
| ------------------------ | ------------------------------------------------------------------- |
| Purpose and traceability | Why the module exists and which BRD items it delivers               |
| Authorized users         | Which persona can do each action, from the permission model         |
| Preconditions            | What must already be true before the work can start                 |
| User stories             | What each role needs to do, and why                                 |
| Detailed requirements    | Precise "shall" statements, each under its BRD parent ID            |
| User journey             | Step-by-step flow: who does what, and how the system responds       |
| Screens and fields       | The fields a user sees, in business terms                           |
| Status model             | Allowed statuses, transitions and who can make them                 |
| Buttons and actions      | Every button, where it appears, who sees it and the rules it checks |
| Validations and messages | Rules the system enforces, and the exact error message shown        |
| Notifications            | Who is told what, and when                                          |
| Acceptance criteria      | Given / When / Then tests used for QA and UAT                       |
| Open questions           | Decisions still needed from the client                              |

Salesforce object and field API names are defined in [05 Data Architecture](/data-architecture/). Access per role is defined in [04 User Roles & Permissions](/permissions/).

## Conventions

- **Shall** means mandatory for release 1. **Should** means desirable, and is built if time allows.
- **Priority:** High = must have for release 1, Medium = should have, Low = could have.
- Detailed requirements use their BRD parent ID plus a number: `FR-REQ-001` → `FR-REQ-001.1`.
- New ID types used in this specification are listed in [Requirement ID conventions](/getting-started/requirement-ids).
- Role names refer to the [user roles](/business-requirements/brd#_5-1-primary-user-roles) UR-001 to UR-007.

## Modules

| Module                                                   | Code     | BRD scope      | Priority |
| -------------------------------------------------------- | -------- | -------------- | -------- |
| [General system behaviour](./general)                    | GEN      | SC-013, NFR    | High     |
| [Customer management](./customers)                       | CUS      | SC-001         | High     |
| [Property management](./properties)                      | PRO      | SC-002         | High     |
| [Asset management](./assets)                             | AST      | SC-003         | High     |
| [Maintenance requests](./maintenance-requests)           | REQ      | SC-004         | High     |
| [Work orders](./work-orders)                             | WO       | SC-005         | High     |
| [Technicians and assignment](./technicians-assignment)   | TEC      | SC-006, SC-007 | High     |
| [Preventive maintenance](./preventive-maintenance)       | PM       | SC-008         | High     |
| [SLA management](./sla)                                  | SLA      | SC-009         | High     |
| [Vendors and expenses](./vendors-expenses)               | VEN, EXP | SC-010, SC-011 | Medium   |
| [Reports and dashboards](./reports-dashboards)           | REP      | SC-012         | High     |
| [Operations dashboard](./operations-dashboard) (MOD-001) | DASH     | SC-012         | High     |

## End-to-end lifecycle

```mermaid
flowchart LR
    R[Maintenance request] -->|Approved| W[Work order]
    P[Maintenance plan] -->|Due| W
    W --> A[Technician assignment]
    A --> X[Job executed]
    X --> V[Coordinator verifies]
    V --> C[Closed and customer notified]
    W -.-> E[Expenses]
    W -.-> S[SLA clock]
```

## Open questions register

All open questions from every module, for the discovery workshop.

| ID          | Question                                                                                                          | Module |
| ----------- | ----------------------------------------------------------------------------------------------------------------- | ------ |
| OQ-GEN-001  | Which notification channels are needed in release 1 beyond email and in-app?                                      | GEN    |
| OQ-DASH-001 | Which work order statuses count as pending? Proposed: New, Scheduled, Assigned.                                   | DASH   |
| OQ-DASH-002 | Does completed mean Closed only (verified), or also technician-Completed? Proposed: Closed only.                  | DASH   |
| OQ-DASH-003 | Which org edition, and which dashboards run as the viewer (dynamic dashboards are limited per edition)?           | DASH   |
| OQ-DASH-004 | Is opening a technician record in two clicks from the dashboard acceptable, or is a custom component needed?      | DASH   |
| OQ-DASH-005 | Does the Status filter use request status or work order status? Proposed: work order status.                      | DASH   |
| OQ-CUS-001  | Can one customer contact be authorised for several customer accounts?                                             | CUS    |
| OQ-REQ-001  | Will customers submit requests themselves in release 1 (portal), or only through staff?                           | REQ    |
| OQ-REQ-002  | Which priorities may a customer choose, and who may set Critical?                                                 | REQ    |
| OQ-REQ-003  | How does a request move from New to Under Review: a Start review button, or automatically when first opened?      | REQ    |
| OQ-WO-001   | Can one work order have more than one technician at the same time?                                                | WO     |
| OQ-WO-002   | Is customer sign-off required before a work order can be closed?                                                  | WO     |
| OQ-TEC-001  | Are technicians Salesforce users with their own licence, or records managed by staff?                             | TEC    |
| OQ-PM-001   | Is the next due date based on the planned date or the actual completion date?                                     | PM     |
| OQ-PM-002   | Technicians can only read requests. Does Raise repair request create one in system mode, or notify a coordinator? | PM     |
| OQ-SLA-001  | Exactly which event stops the response clock?                                                                     | SLA    |
| OQ-SLA-002  | Do SLA targets vary by customer contract, or only by priority?                                                    | SLA    |
| OQ-EXP-001  | Is there an expense amount above which a second approval is needed?                                               | EXP    |

## Document history

| Version | Date       | Author                    | Change                                                                                                                                                                    |
| ------- | ---------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.0     | 2026-12-23 | FieldOps 360 Project Team | Initial draft                                                                                                                                                             |
| 1.1     | 2026-12-24 | FieldOps 360 Project Team | AC-REQ-002 starts from Under Review; work order diagram shows every cancellation the transition table allows                                                              |
| 1.2     | 2026-12-24 | FieldOps 360 Project Team | VR-PRO-005 added: a service location with child locations cannot be deleted                                                                                               |
| 1.3     | 2026-12-24 | FieldOps 360 Project Team | Each module page gains Authorized users, Preconditions, User journey, and Buttons and actions. New open questions OQ-REQ-003 and OQ-PM-002                                |
| 1.4     | 2026-12-24 | FieldOps 360 Project Team | Operations dashboard module (MOD-001, FR-DASH-001 to FR-DASH-012) added from the FRD; KPI-011 and KPI-012 added; open questions OQ-DASH-001 to OQ-DASH-005                |
| 1.5     | 2026-12-24 | FieldOps 360 Project Team | VR-AST-006 added: new assets need an active property. Asset status diagram shows that Needs attention can also be decommissioned, as the transition table already allowed |
