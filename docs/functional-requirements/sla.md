# SLA management

## Purpose and traceability

Measure every request against the response and resolution times promised to the customer, warn before a deadline is missed, and record breaches. This module delivers business process BP-PR-005.

| BRD item                    | Delivered by                  |
| --------------------------- | ----------------------------- |
| SC-009, BP-PR-005           | This module                   |
| FR-SLA-001 to FR-SLA-006    | Detailed requirements below   |
| BP-005, BO-003              | Deadlines, warnings, breaches |
| KPI-004 to KPI-006, KPI-010 | SLA fields used by reports    |

## Definitions

| Term            | Definition                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------- |
| SLA policy      | A set of response and resolution targets for one priority (and optionally one SLA tier).                      |
| Business hours  | The working days, hours and holidays used to count time. Each service region has one business-hours calendar. |
| Response time   | Business time from **Received at** until the first work order moves to **In Progress** (technician on site).  |
| Resolution time | Business time from **Received at** until the last work order is **Completed**.                                |
| Paused time     | Time when the clock stops: request Pending Information, or work order On Hold for _Awaiting customer access_. |
| At risk         | 75% of the allowed time has passed and the target is not met.                                                 |

## Authorized users

Who can do what in this module. ✓ means allowed. The full rules are in [04 User Roles & Permissions](/permissions/), which wins if the two ever differ.

| Action                                                      | Ops Manager | Coordinator | Technician | Vendor Mgr | Finance Mgr | Admin |
| ----------------------------------------------------------- | :---------: | :---------: | :--------: | :--------: | :---------: | :---: |
| View SLA policies and business-hours calendars              |      ✓      |      ✓      |     —      |     —      |      ✓      |   ✓   |
| Create and change SLA policies and business-hours calendars |      —      |      —      |     —      |     —      |      —      |   ✓   |
| See deadlines and SLA status on requests and work orders    |      ✓      |      ✓      |     ✓      |     —      |      ✓      |   ✓   |
| View SLA breaches                                           |      ✓      |      ✓      |     —      |     —      |      ✓      |   ✓   |
| Record a breach reason                                      |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| Delete SLA breaches                                         |      —      |      —      |     —      |     —      |      —      |   —   |

Technicians see SLA status only on work orders assigned to them. Recording a breach reason needs `FO360_Explain_SLA_Breach`. Nobody, including administrators, can delete a breach (FR-SLA-005.3).

## Preconditions

What must already be true before a user can start the work in this module.

| ID         | Precondition                                                                                              |
| ---------- | --------------------------------------------------------------------------------------------------------- |
| PC-SLA-001 | Each service region has a business-hours calendar with its public holidays (FR-SLA-001.2).                |
| PC-SLA-002 | An active Standard-tier policy exists for every priority, so every request finds a policy (FR-SLA-001.3). |
| PC-SLA-003 | The property has a service region, which chooses the calendar.                                            |
| PC-SLA-004 | If the customer has no SLA tier, the Standard tier is used.                                               |

## User stories

| ID         | Story                                                                                                                            | Requirements           |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| US-SLA-001 | As a **System Administrator**, I want to configure targets per priority and tier, so that each contract is measured correctly.   | FR-SLA-001             |
| US-SLA-002 | As a **Service Coordinator**, I want to see the deadline and a colour on every request, so that I work on the most urgent first. | FR-SLA-002, FR-SLA-004 |
| US-SLA-003 | As an **Operations Manager**, I want to be warned before a breach, so that I can act in time.                                    | FR-SLA-004             |
| US-SLA-004 | As an **Operations Manager**, I want monthly SLA compliance per customer, so that I can report to clients.                       | FR-SLA-006             |

## Detailed requirements

| ID           | Requirement                                                                                                                                                        | Priority |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| FR-SLA-001.1 | Administrators shall create SLA policies with priority, SLA tier, response target and resolution target (in hours), and whether they count business hours or 24/7. | High     |
| FR-SLA-001.2 | Administrators shall maintain one business-hours calendar per service region, with public holidays.                                                                | High     |
| FR-SLA-001.3 | The system shall choose the policy matching the request's priority and the customer's SLA tier, falling back to the Standard tier.                                 | High     |
| FR-SLA-001.4 | Changes to a policy shall apply only to requests received after the change.                                                                                        | High     |
| FR-SLA-002.1 | On creation, the system shall calculate **Response due** from Received at plus the response target, in the property's business hours.                              | High     |
| FR-SLA-003.1 | On creation, the system shall calculate **Resolution due** the same way, using the resolution target.                                                              | High     |
| FR-SLA-002.2 | When priority changes, both deadlines shall be recalculated from Received at using the new policy.                                                                 | High     |
| FR-SLA-002.3 | When the clock is paused, the paused business time shall be added to both deadlines when it resumes.                                                               | High     |
| FR-SLA-004.1 | The request and work order shall show SLA status: On track, At risk, Paused, Breached, Met, with colours green, amber, grey, red, blue.                            | High     |
| FR-SLA-004.2 | The system shall re-check open requests at least every 15 minutes and mark them At risk or Breached.                                                               | High     |
| FR-SLA-005.1 | When a deadline passes before it is met, the system shall record a breach: which target, when, and by how much.                                                    | High     |
| FR-SLA-005.2 | A breached request shall stay breached even if it is later met.                                                                                                    | High     |
| FR-SLA-005.3 | Managers shall record a breach reason; they cannot delete a breach.                                                                                                | Medium   |
| FR-SLA-006.1 | Reports shall show response and resolution compliance by month, customer, priority and category (see [Reports](./reports-dashboards)).                             | High     |

### Default policies (proposed, to be confirmed)

| Priority | Response (Standard) | Resolution (Standard) | Response (Premium) | Resolution (Premium) | Clock    |
| -------- | ------------------- | --------------------- | ------------------ | -------------------- | -------- |
| Critical | 2 hours             | 8 hours               | 1 hour             | 4 hours              | 24/7     |
| High     | 4 business hours    | 24 business hours     | 2 business hours   | 16 business hours    | Business |
| Medium   | 8 business hours    | 3 business days       | 4 business hours   | 2 business days      | Business |
| Low      | 2 business days     | 10 business days      | 1 business day     | 5 business days      | Business |

### Worked example

Region calendar: Sunday to Thursday, 08:00–17:00. A **High** request is received **Thursday 15:00**. Response target 4 business hours:

- Thursday 15:00–17:00 counts 2 hours.
- Friday and Saturday are not business days.
- Sunday 08:00–10:00 counts the remaining 2 hours.
- **Response due: Sunday 10:00.**

If the request is Pending Information from Sunday 09:00 to 11:00, the deadline moves by 2 business hours to **Sunday 12:00**.

## User journey

### UJ-SLA-001 — Set up an SLA policy

| Step | Actor | Action                                                                                    | System response                                                                                                |
| ---- | ----- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1    | Admin | Clicks **New** on the SLA Policies tab                                                    | Shows the policy form                                                                                          |
| 2    | Admin | Enters priority, SLA tier, response and resolution targets and the clock type, then saves | Checks VR-SLA-001 to VR-SLA-003. The policy applies only to requests received after this change (FR-SLA-001.4) |

### UJ-SLA-002 — Follow a request against its deadlines

| Step | Actor       | Action                                                                 | System response                                                                                                                                                        |
| ---- | ----------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | —           | A request is saved                                                     | Chooses the policy, then calculates Response due and Resolution due in the property's business hours                                                                   |
| 2    | —           | Every 15 minutes                                                       | Re-checks open requests. At 75% of the allowed time, marks the request At risk and alerts the coordinator and technician (NT-SLA-001)                                  |
| 3    | Coordinator | Sees the amber status and acts, for example by assigning or escalating | —                                                                                                                                                                      |
| 4    | —           | A deadline passes before it is met                                     | Records a breach and marks the request Breached. Alerts the coordinator and Operations Manager (NT-SLA-002), and the Business Owner for Critical requests (NT-SLA-003) |
| 5    | Ops Manager | Opens the breach and records the reason                                | Saves the reason. The breach can't be deleted                                                                                                                          |

## Buttons and actions

| Button or action                      | Where                        | Who sees it                           | What it does                                               | Rules                    |
| ------------------------------------- | ---------------------------- | ------------------------------------- | ---------------------------------------------------------- | ------------------------ |
| New / Edit (SLA policy)               | SLA Policies tab             | Admin                                 | Creates or changes a policy                                | VR-SLA-001 to VR-SLA-003 |
| Business-hours calendars and holidays | Administration settings      | Admin                                 | Maintains working days, hours and holidays per region      | FR-SLA-001.2             |
| SLA status indicator                  | Request and work order pages | Everyone who can open the record      | Shows On track, At risk, Paused, Breached or Met in colour | FR-SLA-004.1; read-only  |
| Edit breach reason                    | SLA breach page              | Users with `FO360_Explain_SLA_Breach` | Records why the target was missed                          | FR-SLA-005.3             |

This module has no screen of its own for staff other than administrators. Its results appear on requests, work orders and [reports](./reports-dashboards).

## Validations and messages

| ID         | Rule                                                    | Message                                                         |
| ---------- | ------------------------------------------------------- | --------------------------------------------------------------- |
| VR-SLA-001 | Response target must be shorter than resolution target. | The response target must be shorter than the resolution target. |
| VR-SLA-002 | Only one active policy per priority and tier.           | An active policy already exists for this priority and tier.     |
| VR-SLA-003 | Targets must be greater than zero.                      | Targets must be greater than zero.                              |

## Notifications

| ID         | When                      | Who                                    | Channel       |
| ---------- | ------------------------- | -------------------------------------- | ------------- |
| NT-SLA-001 | Request becomes At risk   | Owner coordinator, assigned technician | In-app        |
| NT-SLA-002 | Request breaches a target | Owner coordinator, Operations Manager  | In-app, email |
| NT-SLA-003 | Critical request breaches | Operations Manager, Business Owner     | Email         |

## Acceptance criteria

| ID         | Given                                                    | When                                         | Then                                                 |
| ---------- | -------------------------------------------------------- | -------------------------------------------- | ---------------------------------------------------- |
| AC-SLA-001 | The worked example above                                 | The request is saved                         | Response due is Sunday 10:00                         |
| AC-SLA-002 | The same request, Pending Information Sunday 09:00–11:00 | Information is received                      | Response due becomes Sunday 12:00                    |
| AC-SLA-003 | A Critical request with response due at 12:00            | It is 11:31 and no work order is In Progress | SLA status is At risk and NT-SLA-001 is sent         |
| AC-SLA-004 | A request past its resolution due                        | The check runs                               | SLA status is Breached and a breach is recorded      |
| AC-SLA-005 | A breached request                                       | It is later completed                        | The breach remains on record                         |
| AC-SLA-006 | Priority changes from Medium to High                     | The change is saved                          | Both deadlines are recalculated with the High policy |

## Open questions

| ID         | Question                                                                                                   |
| ---------- | ---------------------------------------------------------------------------------------------------------- |
| OQ-SLA-001 | Does the response clock stop when the technician arrives on site (proposed), or when a technician accepts? |
| OQ-SLA-002 | Do SLA targets vary by customer contract, or only by priority and tier?                                    |
