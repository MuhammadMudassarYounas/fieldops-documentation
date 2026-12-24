# Work orders

## Purpose and traceability

A work order is the unit of work a technician performs. It comes from an approved request or from a preventive maintenance plan, and runs from scheduling to verified completion. This module delivers business process BP-PR-002.

| BRD item               | Delivered by                |
| ---------------------- | --------------------------- |
| SC-005, BP-PR-002      | This module                 |
| FR-WO-001 to FR-WO-008 | Detailed requirements below |
| BP-002, BO-002         | Status model and timestamps |

## User stories

| ID        | Story                                                                                                                                    | Requirements         |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| US-WO-001 | As a **Service Coordinator**, I want to schedule a work order with clear instructions, so that the technician knows what to do and when. | FR-WO-001, FR-WO-003 |
| US-WO-002 | As a **Field Technician**, I want to see my jobs for today and update their status from my phone, so that the office knows where I am.   | FR-WO-005            |
| US-WO-003 | As a **Field Technician**, I want to record what I did and attach photos, so that the job is properly documented.                        | FR-WO-006            |
| US-WO-004 | As a **Service Coordinator**, I want to check a completed job before closing it, so that poor work is not closed.                        | FR-WO-008            |
| US-WO-005 | As an **Operations Manager**, I want estimated and actual cost on each job, so that I can control spending.                              | FR-WO-007            |

## Detailed requirements

### Create and schedule

| ID          | Requirement                                                                                                                                | Priority |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| FR-WO-001.1 | Coordinators shall create work orders from an approved request (see FR-REQ-006.2) or directly, for an Internal or Preventive work type.    | High     |
| FR-WO-001.2 | Every work order shall have a source: a maintenance request, a maintenance plan, or the Internal work type.                                | High     |
| FR-WO-001.3 | One request may have several work orders, for example a temporary fix and a permanent repair.                                              | Medium   |
| FR-WO-002.1 | Each work order shall receive a unique `WO-` number on save.                                                                               | High     |
| FR-WO-003.1 | Coordinators shall set a scheduled start and end. The system shall default the end from the work type's standard duration.                 | High     |
| FR-WO-003.2 | The coordinator shall record required skills, so that only suitable technicians are offered (see [Technicians](./technicians-assignment)). | High     |

### Assign and execute

| ID          | Requirement                                                                                                                                    | Priority |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-WO-004.1 | Coordinators shall assign one lead technician using the assignment screen described in [Technicians and assignment](./technicians-assignment). | High     |
| FR-WO-004.2 | A work order may instead be subcontracted to an active vendor for its category.                                                                | Medium   |
| FR-WO-005.1 | The assigned technician shall **Accept** or **Decline** the job. Declining requires a reason and returns the job to Scheduled.                 | High     |
| FR-WO-005.2 | The technician shall move the job to **In Progress** on arrival (recording actual start) and may put it **On Hold** with a hold reason.        | High     |
| FR-WO-005.3 | Technicians shall update only work orders assigned to them.                                                                                    | High     |
| FR-WO-006.1 | To complete a job, the technician shall enter a resolution code and work performed notes. Actual end time is recorded automatically.           | High     |
| FR-WO-006.2 | The technician should be able to attach before and after photos.                                                                               | Medium   |
| FR-WO-006.3 | The technician shall update the asset status when the job changes it (for example back to Operational).                                        | Medium   |

### Cost and verification

| ID          | Requirement                                                                                                                                             | Priority |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-WO-007.1 | Coordinators shall enter an estimated cost. Actual cost shall be the total of approved expenses on the work order (see [Expenses](./vendors-expenses)). | Medium   |
| FR-WO-007.2 | The work order shall show the variance between estimated and actual cost.                                                                               | Low      |
| FR-WO-008.1 | Coordinators and managers shall **Close** a Completed work order, which records who verified it and when.                                               | High     |
| FR-WO-008.2 | They may instead **Return for rework**, with a reason, which moves it back to Accepted and notifies the technician.                                     | High     |
| FR-WO-008.3 | On closing, the system shall record whether the customer confirmed the work: Confirmed, Not reached, Disputed.                                          | Medium   |
| FR-WO-008.4 | Closing the last open work order of a request shall resolve the request (FR-REQ-008.2).                                                                 | High     |

## Screens and fields

| Field                                       | Type            | Required           | Notes                                                                          |
| ------------------------------------------- | --------------- | ------------------ | ------------------------------------------------------------------------------ |
| Work order number                           | Auto            | System             | `WO-000456`                                                                    |
| Source request                              | Lookup          | Conditional        | Required unless the source is a plan or the type is Internal                   |
| Maintenance plan                            | Lookup          | Conditional        | Set when generated by preventive maintenance                                   |
| Work type                                   | Picklist        | Yes                | Corrective, Emergency, Preventive, Inspection, Installation, Internal          |
| Customer, Property, Service location, Asset | Lookups         | Property required  | Copied from the source                                                         |
| Category, Priority                          | Picklists       | Yes                | Copied from the request                                                        |
| Instructions                                | Long text       | Yes                | What the technician must do                                                    |
| Required skills                             | Multi-select    | No                 | Same list as technician skills                                                 |
| Scheduled start / end                       | Date/time       | Yes when Scheduled |                                                                                |
| Lead technician                             | Lookup          | System             | Set by the assignment screen                                                   |
| Vendor                                      | Lookup          | No                 | When subcontracted                                                             |
| Status                                      | Picklist        | System             | See status model                                                               |
| Hold reason                                 | Picklist        | Conditional        | Awaiting parts, Awaiting customer access, Awaiting vendor, Safety issue, Other |
| Decline / return reason                     | Long text       | Conditional        |                                                                                |
| Actual start / end                          | Date/time       | System             | Set on In Progress and Completed                                               |
| Resolution code                             | Picklist        | On complete        | Fixed, Temporary fix, Parts replaced, No fault found, Referred to vendor       |
| Work performed                              | Long text       | On complete        |                                                                                |
| Estimated cost                              | Currency        | No                 |                                                                                |
| Actual cost                                 | Currency        | System             | Sum of approved expenses                                                       |
| Customer confirmation                       | Picklist        | On close           | Confirmed, Not reached, Disputed                                               |
| Verified by / at                            | User, Date/time | System             | Set on Close                                                                   |

## Status model

```mermaid
stateDiagram-v2
    [*] --> New
    New --> Scheduled: Dates set
    Scheduled --> Assigned: Technician assigned
    Assigned --> Accepted: Technician accepts
    Assigned --> Scheduled: Technician declines
    Accepted --> InProgress: Technician arrives
    InProgress --> OnHold
    OnHold --> InProgress
    InProgress --> Completed: Technician completes
    Completed --> Closed: Coordinator verifies
    Completed --> Accepted: Return for rework
    New --> Cancelled
    Scheduled --> Cancelled
    Assigned --> Cancelled
    Accepted --> Cancelled
    InProgress --> Cancelled
    OnHold --> Cancelled
    Completed --> Cancelled
    Closed --> [*]
    Cancelled --> [*]
```

| Transition                      | Who                              | Required input                  |
| ------------------------------- | -------------------------------- | ------------------------------- |
| New → Scheduled                 | Coordinator                      | Scheduled start and end         |
| Scheduled → Assigned            | Coordinator                      | Lead technician (or vendor)     |
| Assigned → Accepted / Scheduled | Assigned technician              | Decline reason when declining   |
| Accepted → In Progress          | Assigned technician              | None (actual start recorded)    |
| In Progress ↔ On Hold           | Assigned technician, Coordinator | Hold reason                     |
| In Progress → Completed         | Assigned technician              | Resolution code, work performed |
| Completed → Closed              | Coordinator, Manager             | Customer confirmation           |
| Completed → Accepted            | Coordinator, Manager             | Return reason                   |
| Any open status → Cancelled     | Coordinator, Manager             | Cancellation reason             |

Closed and Cancelled are terminal.

## Validations and messages

| ID        | Rule                                                                     | Message                                                                |
| --------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| VR-WO-001 | A work order needs a source request or plan unless its type is Internal. | Link this work order to a request or maintenance plan.                 |
| VR-WO-002 | Scheduled end must be after scheduled start.                             | Scheduled end must be after the start.                                 |
| VR-WO-003 | Resolution code and work performed are required to complete.             | Enter the resolution code and what was done before completing the job. |
| VR-WO-004 | Hold reason is required for On Hold.                                     | Choose why the job is on hold.                                         |
| VR-WO-005 | A technician can only change work orders assigned to them.               | You can only update jobs assigned to you.                              |
| VR-WO-006 | Status can only move along the allowed transitions above.                | This status change isn't allowed. Current status: {status}.            |
| VR-WO-007 | Closed and Cancelled work orders cannot be edited.                       | This work order is closed and can't be changed.                        |
| VR-WO-008 | Cancelling requires a reason.                                            | Enter why the work order is being cancelled.                           |

## Notifications

| ID        | When                                | Who                               | Channel       |
| --------- | ----------------------------------- | --------------------------------- | ------------- |
| NT-WO-001 | Work order assigned                 | Assigned technician               | In-app, email |
| NT-WO-002 | Technician declines                 | Coordinator who assigned it       | In-app        |
| NT-WO-003 | Technician on the way / In Progress | Requester (optional per customer) | Email         |
| NT-WO-004 | Work order completed                | Coordinator                       | In-app        |
| NT-WO-005 | Returned for rework                 | Assigned technician               | In-app, email |
| NT-WO-006 | Work order closed                   | Requester                         | Email         |

## Acceptance criteria

| ID        | Given                                              | When                                               | Then                                                                 |
| --------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------- |
| AC-WO-001 | An approved request                                | The coordinator creates a work order               | It has a `WO-` number and the request's details                      |
| AC-WO-002 | An Assigned work order                             | The technician declines with a reason              | It returns to Scheduled and the coordinator is notified              |
| AC-WO-003 | An In Progress work order                          | The technician completes it without work performed | Save is blocked with VR-WO-003                                       |
| AC-WO-004 | Technician A is assigned WO-1                      | Technician B tries to update WO-1                  | The update is blocked (VR-WO-005)                                    |
| AC-WO-005 | A Completed work order                             | The coordinator closes it as Confirmed             | Status is Closed, verified by/at is set, and the request is Resolved |
| AC-WO-006 | A Completed work order                             | The coordinator returns it for rework              | Status is Accepted and the technician gets NT-WO-005                 |
| AC-WO-007 | A work order with approved expenses of 300 and 200 | A manager opens it                                 | Actual cost shows 500                                                |

## Open questions

| ID        | Question                                                                    |
| --------- | --------------------------------------------------------------------------- |
| OQ-WO-001 | Can one work order have more than one technician at the same time (a crew)? |
| OQ-WO-002 | Is customer sign-off mandatory before closing, and must it be a signature?  |
