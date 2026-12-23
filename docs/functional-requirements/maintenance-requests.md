# Maintenance requests

## Purpose and traceability

Capture every maintenance problem in one place, whatever channel it came from, then review it and turn approved requests into work orders. This is the start of business process BP-PR-001.

| BRD item                 | Delivered by                          |
| ------------------------ | ------------------------------------- |
| SC-004, BP-PR-001        | This module                           |
| FR-REQ-001 to FR-REQ-008 | Detailed requirements below           |
| BR-PR-001 to BR-PR-007   | Validations and status model          |
| BP-001, BO-001           | Channel field, one record per request |

## User stories

| ID         | Story                                                                                                                                     | Requirements           |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| US-REQ-001 | As a **Service Coordinator**, I want to log a request received by phone, email or WhatsApp in under two minutes, so that nothing is lost. | FR-REQ-001, FR-REQ-003 |
| US-REQ-002 | As a **Customer** (UR-005), I want a reference number for my request, so that I can follow up on it.                                      | FR-REQ-002             |
| US-REQ-003 | As a **Service Coordinator**, I want to attach the photos the customer sent, so that the technician sees the problem before arriving.     | FR-REQ-005             |
| US-REQ-004 | As a **Service Coordinator**, I want to approve a request and create its work order in one step, so that work starts quickly.             | FR-REQ-006             |
| US-REQ-005 | As a **Service Coordinator**, I want to reject a request with a reason, so that the customer understands why.                             | FR-REQ-006, FR-REQ-007 |
| US-REQ-006 | As an **Operations Manager**, I want to see the full status history of a request, so that I can answer customer complaints.               | FR-REQ-008             |

## Detailed requirements

### Create

| ID           | Requirement                                                                                                                          | Priority |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| FR-REQ-001.1 | Coordinators and managers shall create requests from the Requests tab, and from the customer, property and asset pages (pre-filled). | High     |
| FR-REQ-001.2 | When a property is chosen, the system shall fill in the customer, and offer only that customer's authorised requesters.              | High     |
| FR-REQ-001.3 | When an asset is chosen, the system shall fill in its property and service location.                                                 | High     |
| FR-REQ-001.4 | The system shall record the channel the request came from and the date and time it was received.                                     | High     |
| FR-REQ-001.5 | Before saving, the system shall show other open requests for the same asset or location, so that duplicates can be avoided.          | Medium   |
| FR-REQ-002.1 | Each request shall receive a unique `REQ-` reference number on save (see [General](./general#reference-numbers)).                    | High     |

### Classify

| ID           | Requirement                                                                                                                         | Priority |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-REQ-003.1 | Users shall choose one category and, optionally, a sub-category that depends on it.                                                 | High     |
| FR-REQ-004.1 | The system shall suggest a priority from the asset's criticality and the category. The user may change it, within their permission. | High     |
| FR-REQ-004.2 | Only coordinators and managers shall set or change a priority to **Critical**.                                                      | High     |
| FR-REQ-004.3 | Changing priority after approval shall require a reason, and shall recalculate the SLA deadlines.                                   | High     |

### Attach

| ID           | Requirement                                                                                                    | Priority |
| ------------ | -------------------------------------------------------------------------------------------------------------- | -------- |
| FR-REQ-005.1 | Users shall attach photos and documents to the request. Attachments are visible from the resulting work order. | Medium   |

### Review, approve and reject

| ID           | Requirement                                                                                                                                                                                                  | Priority |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| FR-REQ-006.1 | The request page shall have buttons **Request information**, **Approve**, **Approve and create work order**, **Reject** and **Cancel**, shown only when allowed by the status model.                         | High     |
| FR-REQ-006.2 | **Approve and create work order** shall create a work order copied from the request (customer, property, location, asset, category, priority, description, attachments) and open it.                         | High     |
| FR-REQ-006.3 | **Request information** shall ask for a message, email it to the requester, and pause the SLA clock until the requester replies or the coordinator resumes.                                                  | High     |
| FR-REQ-007.1 | **Reject** and **Cancel** shall require a reason from a list (Duplicate, Not covered by contract, Customer not authorised, Insufficient information, Withdrawn by customer, Other) and a comment when Other. | High     |
| FR-REQ-007.2 | The rejection reason shall be included in the email to the requester.                                                                                                                                        | High     |

### History and closure

| ID           | Requirement                                                                                                                                        | Priority |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-REQ-008.1 | Every status change shall be recorded with old value, new value, user and time (BR-PR-007).                                                        | High     |
| FR-REQ-008.2 | The request shall move to **Resolved** automatically when all its work orders are Closed, and to **Closed** 3 calendar days later unless reopened. | High     |
| FR-REQ-008.3 | A coordinator shall be able to reopen a Resolved request within those 3 days, with a reason.                                                       | Medium   |

## Screens and fields

| Field                         | Type               | Required    | Notes                                                                                                           |
| ----------------------------- | ------------------ | ----------- | --------------------------------------------------------------------------------------------------------------- |
| Request number                | Auto               | System      | `REQ-000123`                                                                                                    |
| Subject                       | Text (120)         | Yes         | Short summary                                                                                                   |
| Description                   | Long text          | Yes         | What the customer reported                                                                                      |
| Customer                      | Lookup             | Yes         | Filled from property                                                                                            |
| Property                      | Lookup             | Yes         | Active properties of active customers                                                                           |
| Service location              | Lookup             | No          | Must belong to the property                                                                                     |
| Asset                         | Lookup             | No          | Must belong to the property, not decommissioned                                                                 |
| Requester                     | Lookup             | Yes         | Authorised requester of the customer                                                                            |
| Channel                       | Picklist           | Yes         | Phone, Email, WhatsApp, Customer portal, Walk-in, Internal, Preventive plan                                     |
| Received at                   | Date/time          | Yes         | Defaults to now. Starts the SLA clock                                                                           |
| Category                      | Picklist           | Yes         | HVAC, Electrical, Plumbing, Civil & carpentry, Lift & escalator, Fire & safety, Cleaning, Pest control, General |
| Sub-category                  | Dependent picklist | No          | For example HVAC → No cooling, Water leak, Noise                                                                |
| Priority                      | Picklist           | Yes         | Critical, High, Medium, Low                                                                                     |
| Status                        | Picklist           | System      | See status model                                                                                                |
| Reason                        | Picklist           | Conditional | Required for Rejected and Cancelled                                                                             |
| Reason comment                | Long text          | Conditional | Required when Reason is Other                                                                                   |
| SLA policy                    | Lookup             | System      | See [SLA management](./sla)                                                                                     |
| Response due / Resolution due | Date/time          | System      | Calculated                                                                                                      |
| SLA status                    | Picklist           | System      | On track, At risk, Breached, Met, Paused                                                                        |
| Work orders                   | Related list       | System      |                                                                                                                 |

## Status model

```mermaid
stateDiagram-v2
    [*] --> New
    New --> UnderReview: Coordinator picks up
    New --> PendingInformation
    UnderReview --> PendingInformation: Request information
    PendingInformation --> UnderReview: Requester replies
    UnderReview --> Approved
    Approved --> InProgress: Work order created
    UnderReview --> InProgress: Approve and create work order
    InProgress --> Resolved: All work orders closed
    Resolved --> Closed: After 3 days
    Resolved --> InProgress: Reopened
    New --> Rejected
    UnderReview --> Rejected
    PendingInformation --> Cancelled
    New --> Cancelled
    UnderReview --> Cancelled
    Approved --> Cancelled
    Closed --> [*]
    Rejected --> [*]
    Cancelled --> [*]
```

| Status              | Meaning                              | Who can move it here        | SLA clock |
| ------------------- | ------------------------------------ | --------------------------- | --------- |
| New                 | Logged, not yet reviewed             | Anyone who creates requests | Running   |
| Under Review        | A coordinator is reviewing           | Coordinator, Manager        | Running   |
| Pending Information | Waiting for the requester            | Coordinator, Manager        | Paused    |
| Approved            | Accepted, work order not yet created | Coordinator, Manager        | Running   |
| In Progress         | At least one open work order         | System                      | Running   |
| Resolved            | All work orders closed               | System                      | Stopped   |
| Closed              | Final                                | System, Coordinator         | Stopped   |
| Rejected            | Not accepted. Final                  | Coordinator, Manager        | Stopped   |
| Cancelled           | Withdrawn. Final                     | Coordinator, Manager        | Stopped   |

Closed, Rejected and Cancelled are **terminal statuses** (used by KPI-002 Open Requests).

## Validations and messages

| ID         | Rule                                                                                | Message                                                                      |
| ---------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| VR-REQ-001 | Property must be active and belong to an active customer (BR-PR-002, FR-CUS-005.2). | Choose an active property of an active customer.                             |
| VR-REQ-002 | Requester must be an active Authorised Requester of the customer (BR-PR-003).       | This contact isn't authorised to raise requests for this customer.           |
| VR-REQ-003 | Category and priority are required (BR-PR-004).                                     | Choose a category and a priority.                                            |
| VR-REQ-004 | Reason is required for Rejected and Cancelled (BR-PR-005).                          | A reason is required. Choose why the request is being rejected or cancelled. |
| VR-REQ-005 | Reason comment is required when Reason is Other.                                    | Describe the reason in the comment.                                          |
| VR-REQ-006 | Only Approved or Under Review requests can create work orders (BR-PR-006).          | Approve the request before creating a work order.                            |
| VR-REQ-007 | Terminal statuses cannot be changed, except Resolved → In Progress (reopen).        | This request is closed and can't be changed.                                 |
| VR-REQ-008 | Asset and service location must belong to the selected property.                    | The asset and location must be in the selected property.                     |
| VR-REQ-009 | Received at cannot be in the future.                                                | Received date and time can't be in the future.                               |

## Notifications

| ID         | When                                   | Who                                         | Channel       |
| ---------- | -------------------------------------- | ------------------------------------------- | ------------- |
| NT-REQ-001 | Request created                        | Requester (acknowledgement with number)     | Email         |
| NT-REQ-002 | Request created with Critical priority | All coordinators and the Operations Manager | In-app, email |
| NT-REQ-003 | Request information needed             | Requester                                   | Email         |
| NT-REQ-004 | Request rejected or cancelled          | Requester, with reason                      | Email         |
| NT-REQ-005 | Request resolved                       | Requester                                   | Email         |

## Acceptance criteria

| ID         | Given                                               | When                                                 | Then                                                                       |
| ---------- | --------------------------------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------- |
| AC-REQ-001 | An active property with an authorised requester     | A coordinator logs a phone request                   | A `REQ-` number is shown and the requester receives NT-REQ-001             |
| AC-REQ-002 | A new request                                       | The coordinator clicks Approve and create work order | A work order is created with the request's details; request is In Progress |
| AC-REQ-003 | A new request                                       | The coordinator clicks Reject without a reason       | Save is blocked with VR-REQ-004                                            |
| AC-REQ-004 | A request Under Review                              | The coordinator requests information                 | Status is Pending Information, SLA status is Paused, requester is emailed  |
| AC-REQ-005 | A request with one work order                       | The work order is closed                             | The request becomes Resolved, then Closed after 3 days                     |
| AC-REQ-006 | A requester who is not an Authorised Requester      | A coordinator selects them                           | They cannot be selected (VR-REQ-002)                                       |
| AC-REQ-007 | 50 requests created at the same time by data import | The import finishes                                  | All 50 have unique numbers and correct SLA deadlines                       |

## Open questions

| ID         | Question                                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------ |
| OQ-REQ-001 | Will customers submit requests themselves in release 1 (Experience Cloud portal, which needs licences), or only through staff? |
| OQ-REQ-002 | Which priorities may a customer choose, and should Critical requests skip review and create a work order automatically?        |
