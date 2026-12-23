# Preventive maintenance

## Purpose and traceability

Plan recurring maintenance for assets (for example quarterly chiller servicing) and let the system create the work orders on time, so that scheduled work is never forgotten. This module delivers business process BP-PR-004.

| BRD item                | Delivered by                       |
| ----------------------- | ---------------------------------- |
| SC-008, BP-PR-004       | This module                        |
| FR-PM-001 to FR-PM-005  | Detailed requirements below        |
| BP-006, BO-005, KPI-009 | Plans, generation, completion rate |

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

| ID        | Question                                                                                        |
| --------- | ----------------------------------------------------------------------------------------------- |
| OQ-PM-001 | Should the default schedule basis be Fixed (planned date) or Floating (actual completion date)? |
