# Preventive maintenance

## Purpose and traceability

Plan recurring maintenance for assets (for example quarterly chiller servicing) and let the system create the work orders on time, so that scheduled work is never forgotten. This module delivers business process BP-PR-004.

| BRD item                | Delivered by                       |
| ----------------------- | ---------------------------------- |
| SC-008, BP-PR-004       | This module                        |
| FR-PM-001 to FR-PM-005  | Detailed requirements below        |
| BP-006, BO-005, KPI-009 | Plans, generation, completion rate |

## Authorized users

Who can do what in this module. ✓ means allowed. The full rules are in [04 User Roles & Permissions](/permissions/), which wins if the two ever differ.

| Action                                             | Ops Manager | Coordinator | Technician | Vendor Mgr | Finance Mgr | Admin |
| -------------------------------------------------- | :---------: | :---------: | :--------: | :--------: | :---------: | :---: |
| View plans and checklist templates                 |      ✓      |      ✓      |     ✓      |     —      |      ✓      |   ✓   |
| Create and edit plans; activate, pause or end them |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| Create, edit and delete checklist templates        |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| Schedule and assign generated work orders          |      ✓      |      ✓      |     —      |     —      |      —      |   ✓   |
| Answer checklist items                             |      ✓      |      ✓      |     ✓      |     —      |      —      |   ✓   |
| Raise a repair request from a failed item          |      —      |      —      |     ✓      |     —      |      —      |   —   |
| Delete plans                                       |      —      |      —      |     —      |     —      |      —      |   ✓   |

Technicians answer checklist items only on jobs assigned to them. Technicians have read-only access to requests, so how **Raise repair request** creates one is open question OQ-PM-002.

## Preconditions

What must already be true before a user can start the work in this module.

| ID        | Precondition                                                                                                      |
| --------- | ----------------------------------------------------------------------------------------------------------------- |
| PC-PM-001 | The asset (or the property) exists, and the asset is not Decommissioned (VR-PM-005).                              |
| PC-PM-002 | If the plan uses a checklist, its checklist items are set up.                                                     |
| PC-PM-003 | For a work order to be generated, the plan is Active and its next due date is within its lead time (FR-PM-004.1). |
| PC-PM-004 | The daily generation job is scheduled in the org (a post-deployment step).                                        |

## User stories

| ID        | Story                                                                                                                              | Requirements         |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| US-PM-001 | As an **Operations Manager**, I want to set up a maintenance plan for an asset once, so that its jobs are created automatically.   | FR-PM-001, FR-PM-002 |
| US-PM-002 | As a **Service Coordinator**, I want to see all preventive jobs due in the next 30 days, so that I can schedule technicians early. | FR-PM-003            |
| US-PM-003 | As a **Field Technician**, I want a checklist for each inspection, so that I don't miss a step.                                    | FR-PM-005            |
| US-PM-004 | As an **Operations Manager**, I want to know when an inspection finds a fault, so that a repair is raised.                         | FR-PM-005            |

## Detailed requirements

| ID          | Requirement                                                                                                                                      | Priority |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| FR-PM-001.1 | Authorised users shall create a maintenance plan for one asset, or for one property when it is not asset-specific.                               | High     |
| FR-PM-001.2 | A plan shall hold the work type, instructions, required skills, estimated duration and an optional checklist template.                           | High     |
| FR-PM-001.3 | A plan shall be Draft, Active, Paused or Ended. Only Active plans generate work orders.                                                          | High     |
| FR-PM-002.1 | Users shall define the frequency as a number and a unit: every N days, weeks, months or years (for example every 3 months).                      | High     |
| FR-PM-002.2 | Users shall set a start date and an optional end date.                                                                                           | High     |
| FR-PM-002.3 | Each plan shall have a schedule basis: **Fixed** (next due = previous due + frequency) or **Floating** (next due = last completion + frequency). | Medium   |
| FR-PM-003.1 | The system shall show the next due date on the plan and on the asset.                                                                            | High     |
| FR-PM-003.2 | Coordinators shall have a list of plans due in the next 30 days.                                                                                 | High     |
| FR-PM-004.1 | Every day the system shall create a work order for each Active plan whose next due date is within its lead time (default 14 days).               | High     |
| FR-PM-004.2 | The system shall never create a second open work order for the same plan and due date.                                                           | High     |
| FR-PM-004.3 | Generated work orders shall have type Preventive, a link to the plan, status New, and a scheduled date equal to the due date.                    | High     |
| FR-PM-004.4 | After generating, the system shall calculate the plan's next due date (for Fixed plans), or wait for completion (for Floating plans).            | High     |
| FR-PM-004.5 | Generation shall skip assets that are Decommissioned, and pause the plan with a notification to the Operations Manager.                          | Medium   |
| FR-PM-005.1 | Generated work orders shall copy the plan's checklist. Each item is marked Pass, Fail or Not applicable, with an optional reading and comment.   | Medium   |
| FR-PM-005.2 | A Preventive work order cannot be completed until every checklist item is answered.                                                              | Medium   |
| FR-PM-005.3 | If any item is Fail, the technician shall be offered **Raise repair request**, which creates a request for the same asset.                       | Medium   |

### Example

A plan "Chiller quarterly service" starts on 1 January, every 3 months, Fixed, lead time 14 days:

| Due date  | Work order created on | Next due date set to |
| --------- | --------------------- | -------------------- |
| 1 January | 18 December           | 1 April              |
| 1 April   | 18 March              | 1 July               |
| 1 July    | 17 June               | 1 October            |

## User journey

### UJ-PM-001 — Set up a maintenance plan

| Step | Actor       | Action                                                                                                                                           | System response                                                                               |
| ---- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| 1    | Ops Manager | On the asset page, clicks **New** in Maintenance Plans                                                                                           | Shows the plan form with the asset and property filled in, Status Draft and lead time 14 days |
| 2    | Ops Manager | Enters name, work type, instructions, required skills, frequency (for example 3 Months), schedule basis and start date, and adds checklist items | Checks VR-PM-001 to VR-PM-004                                                                 |
| 3    | Ops Manager | Sets Status to Active and saves                                                                                                                  | Sets the next due date to the start date. The plan now generates work orders                  |

### UJ-PM-002 — Generated work order to inspection result

| Step | Actor       | Action                                                                             | System response                                                                                                                                    |
| ---- | ----------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | —           | The daily job runs                                                                 | Creates a Preventive work order for each Active plan due within its lead time, copies the checklist, and emails coordinators a summary (NT-PM-001) |
| 2    | —           | —                                                                                  | For a Fixed plan, sets the next due date. A Floating plan waits for completion (FR-PM-004.4)                                                       |
| 3    | Coordinator | Schedules and assigns the work order                                               | As in [Work orders](./work-orders)                                                                                                                 |
| 4    | Technician  | Marks each checklist item Pass, Fail or Not applicable, with readings and comments | Blocks completion until every item is answered (VR-PM-006)                                                                                         |
| 5    | Technician  | If an item failed, clicks **Raise repair request**                                 | Creates a request for the same asset (see OQ-PM-002) and alerts the Operations Manager (NT-PM-003)                                                 |

## Screens and fields

### Maintenance plan

| Field                 | Type          | Required    | Notes                                             |
| --------------------- | ------------- | ----------- | ------------------------------------------------- |
| Plan number           | Auto          | System      | `PMP-00012`                                       |
| Plan name             | Text          | Yes         |                                                   |
| Asset                 | Lookup        | Conditional | Asset or property is required                     |
| Property              | Lookup        | Conditional | Filled from asset                                 |
| Work type             | Picklist      | Yes         | Preventive (default), Inspection                  |
| Instructions          | Long text     | Yes         |                                                   |
| Required skills       | Multi-select  | No          |                                                   |
| Frequency             | Number + unit | Yes         | For example 3 Months                              |
| Schedule basis        | Picklist      | Yes         | Fixed (default), Floating                         |
| Start date / End date | Date          | Start yes   |                                                   |
| Lead time (days)      | Number        | Yes         | Default 14                                        |
| Next due date         | Date          | System      |                                                   |
| Status                | Picklist      | Yes         | Draft, Active, Paused, Ended                      |
| Checklist items       | Related list  | No          | Item text, order, reading required (Yes/No), unit |

## Buttons and actions

| Button or action                              | Where                                           | Who sees it                                   | What it does                                    | Rules                     |
| --------------------------------------------- | ----------------------------------------------- | --------------------------------------------- | ----------------------------------------------- | ------------------------- |
| New (plan)                                    | Maintenance Plans tab; asset and property pages | Ops Manager, Admin                            | Opens the plan form                             | VR-PM-001 to VR-PM-004    |
| Edit, including Status (Activate, Pause, End) | Plan page                                       | Ops Manager, Admin                            | Changes the plan, or starts or stops generation | VR-PM-005 when activating |
| Plans due in the next 30 days                 | Maintenance Plans tab, list view                | Ops Manager, Coordinator, Admin               | Lists plans by next due date                    | FR-PM-003.2               |
| New (checklist item)                          | Plan page, Checklist list                       | Ops Manager, Admin                            | Adds a step to the plan's checklist             | —                         |
| Pass / Fail / Not applicable                  | Work order page, Checklist                      | Assigned technician, Coordinator, Ops Manager | Records the result of one item                  | FR-PM-005.1               |
| Raise repair request                          | Work order page, when an item has failed        | Assigned technician                           | Creates a repair request for the same asset     | FR-PM-005.3, OQ-PM-002    |

## Validations and messages

| ID        | Rule                                                    | Message                                                 |
| --------- | ------------------------------------------------------- | ------------------------------------------------------- |
| VR-PM-001 | Either asset or property is required.                   | Choose the asset or property this plan is for.          |
| VR-PM-002 | Frequency must be a whole number of 1 or more.          | Frequency must be at least 1.                           |
| VR-PM-003 | End date must be after start date.                      | End date must be after the start date.                  |
| VR-PM-004 | Lead time must be between 0 and 90 days.                | Lead time must be between 0 and 90 days.                |
| VR-PM-005 | A plan cannot be activated for a decommissioned asset.  | This asset is decommissioned. Choose an active asset.   |
| VR-PM-006 | All checklist items must be answered before completing. | Answer every checklist item before completing this job. |

## Notifications

| ID        | When                                                  | Who                  | Channel       |
| --------- | ----------------------------------------------------- | -------------------- | ------------- |
| NT-PM-001 | Daily summary of preventive work orders created       | Service Coordinators | Email         |
| NT-PM-002 | A plan was paused because its asset is decommissioned | Operations Manager   | In-app, email |
| NT-PM-003 | A checklist item failed                               | Operations Manager   | In-app        |

## Acceptance criteria

| ID        | Given                                                      | When                                 | Then                                             |
| --------- | ---------------------------------------------------------- | ------------------------------------ | ------------------------------------------------ |
| AC-PM-001 | An Active quarterly plan due on 1 April, lead time 14 days | The daily job runs on 18 March       | One Preventive work order is created for 1 April |
| AC-PM-002 | The work order for 1 April already exists                  | The daily job runs again on 19 March | No second work order is created                  |
| AC-PM-003 | A Fixed plan's work order for 1 April is generated         | Generation completes                 | Next due date is 1 July                          |
| AC-PM-004 | A Preventive work order with one unanswered checklist item | The technician tries to complete it  | Completion is blocked with VR-PM-006             |
| AC-PM-005 | 500 plans are due on the same day                          | The daily job runs                   | 500 work orders are created without errors       |

## Open questions

| ID        | Question                                                                                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OQ-PM-001 | Should the default schedule basis be Fixed (planned date) or Floating (actual completion date)?                                                                       |
| OQ-PM-002 | Technicians have read-only access to requests. Should **Raise repair request** create the request automatically in system mode, or notify a coordinator to create it? |
