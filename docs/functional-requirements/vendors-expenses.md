# Vendors and expenses

## Purpose and traceability

Keep a list of approved external service providers, and record every cost of a job (labour, materials, subcontractors) so that the true cost of maintenance is known.

| BRD item                            | Delivered by         |
| ----------------------------------- | -------------------- |
| SC-010, SC-011                      | This module          |
| FR-VEN-001, FR-VEN-002              | Vendor requirements  |
| FR-EXP-001 to FR-EXP-003, FR-WO-007 | Expense requirements |
| BP-007, BO-007, KPI-008             | Cost tracking        |

Full accounting, invoicing and payments are out of scope for release 1 (BRD section 6.2).

## User stories

| ID         | Story                                                                                                                                                           | Requirements           |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| US-VEN-001 | As a **Vendor Manager** (UR-006), I want to register vendors with the services they provide and their insurance expiry, so that we only use approved providers. | FR-VEN-001, FR-VEN-002 |
| US-EXP-001 | As a **Field Technician**, I want to record materials I bought for a job with a photo of the receipt, so that I am reimbursed.                                  | FR-EXP-001, FR-EXP-002 |
| US-EXP-002 | As a **Finance Manager** (UR-007), I want to approve or reject expenses, so that only valid costs count.                                                        | FR-EXP-003             |

## Detailed requirements

### Vendors

| ID           | Requirement                                                                                                                  | Priority |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-VEN-001.1 | Authorised users shall register a vendor with name, status, contact details, trade licence number and insurance expiry date. | Medium   |
| FR-VEN-001.2 | Vendor status shall be Pending approval, Approved, Suspended or Inactive. Only Approved vendors can be used.                 | Medium   |
| FR-VEN-001.3 | A vendor whose insurance has expired shall be treated as Suspended until it is renewed.                                      | Medium   |
| FR-VEN-002.1 | Each vendor shall have one or more service categories, from the same list as request categories.                             | Medium   |
| FR-VEN-002.2 | When subcontracting a work order, only Approved vendors for the work order's category shall be offered.                      | Medium   |

### Expenses

| ID           | Requirement                                                                                                                        | Priority |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-EXP-001.1 | Technicians, coordinators and managers shall record an expense with type, amount, currency, date, description and optional vendor. | Medium   |
| FR-EXP-001.2 | Expense types: Labour, Materials, Subcontractor, Equipment hire, Travel, Other.                                                    | Medium   |
| FR-EXP-001.3 | Users shall attach a receipt. A receipt is required for amounts above a configurable limit (default 100 in the company currency).  | Medium   |
| FR-EXP-002.1 | Every expense shall belong to one work order.                                                                                      | High     |
| FR-EXP-002.2 | Expenses cannot be added to Closed or Cancelled work orders.                                                                       | High     |
| FR-EXP-003.1 | Expenses shall move Draft → Submitted → Approved or Rejected. Rejection needs a reason.                                            | Medium   |
| FR-EXP-003.2 | Finance Managers and Operations Managers shall approve or reject Submitted expenses. Nobody may approve their own expense.         | Medium   |
| FR-EXP-003.3 | Approved expenses shall be added to the work order's actual cost (FR-WO-007.1) and cannot then be edited.                          | Medium   |
| FR-EXP-003.4 | Managers shall have a list of Submitted expenses waiting for approval, oldest first.                                               | Medium   |

## Screens and fields

### Vendor

| Field                         | Type         | Required  | Notes                                                     |
| ----------------------------- | ------------ | --------- | --------------------------------------------------------- |
| Vendor name                   | Text         | Yes       |                                                           |
| Status                        | Picklist     | Yes       | Pending approval (default), Approved, Suspended, Inactive |
| Service categories            | Multi-select | Yes       |                                                           |
| Primary contact, email, phone | Text         | Email yes |                                                           |
| Trade licence number          | Text         | No        |                                                           |
| Insurance expiry              | Date         | No        |                                                           |
| Service regions               | Multi-select | No        |                                                           |
| Rating                        | Number 1–5   | No        | Set by Vendor Manager                                     |

### Expense

| Field            | Type            | Required    | Notes                                |
| ---------------- | --------------- | ----------- | ------------------------------------ |
| Expense number   | Auto            | System      | `EXP-000310`                         |
| Work order       | Lookup          | Yes         | Open work orders only                |
| Type             | Picklist        | Yes         |                                      |
| Amount           | Currency        | Yes         | Greater than zero                    |
| Expense date     | Date            | Yes         | Not in the future                    |
| Vendor           | Lookup          | Conditional | Required when Type is Subcontractor  |
| Description      | Text            | Yes         |                                      |
| Receipt          | Attachment      | Conditional | Required above the receipt limit     |
| Status           | Picklist        | System      | Draft, Submitted, Approved, Rejected |
| Approved by / at | User, Date/time | System      |                                      |
| Rejection reason | Long text       | Conditional |                                      |

## Validations and messages

| ID         | Rule                                                                 | Message                                                     |
| ---------- | -------------------------------------------------------------------- | ----------------------------------------------------------- |
| VR-VEN-001 | Vendor email must be valid.                                          | Enter a valid email address.                                |
| VR-EXP-001 | Amount must be greater than zero.                                    | Amount must be greater than zero.                           |
| VR-EXP-002 | Expense date cannot be in the future.                                | Expense date can't be in the future.                        |
| VR-EXP-003 | Vendor is required for Subcontractor expenses, and must be Approved. | Choose an approved vendor for subcontractor costs.          |
| VR-EXP-004 | A receipt is required above the receipt limit.                       | Attach the receipt for expenses above {limit}.              |
| VR-EXP-005 | A user cannot approve their own expense.                             | You can't approve your own expense.                         |
| VR-EXP-006 | Approved expenses cannot be edited.                                  | This expense is approved and can't be changed.              |
| VR-EXP-007 | Expenses cannot be added to closed or cancelled work orders.         | You can't add expenses to a closed or cancelled work order. |

## Notifications

| ID         | When                                    | Who                     | Channel       |
| ---------- | --------------------------------------- | ----------------------- | ------------- |
| NT-EXP-001 | Expense submitted                       | Finance Manager         | In-app        |
| NT-EXP-002 | Expense approved or rejected            | Person who submitted it | In-app, email |
| NT-VEN-001 | Vendor insurance expires within 30 days | Vendor Manager          | Email         |

## Acceptance criteria

| ID         | Given                                               | When                                   | Then                                          |
| ---------- | --------------------------------------------------- | -------------------------------------- | --------------------------------------------- |
| AC-VEN-001 | A Suspended HVAC vendor and an Approved HVAC vendor | A coordinator subcontracts an HVAC job | Only the Approved vendor is offered           |
| AC-EXP-001 | An expense of 250 with no receipt (limit 100)       | The technician submits it              | Submission is blocked with VR-EXP-004         |
| AC-EXP-002 | A manager submitted an expense                      | The same manager tries to approve it   | Approval is blocked with VR-EXP-005           |
| AC-EXP-003 | A Submitted expense of 300                          | The Finance Manager approves it        | The work order's actual cost increases by 300 |
| AC-EXP-004 | A Closed work order                                 | A user adds an expense                 | Save is blocked with VR-EXP-007               |

## Open questions

| ID         | Question                                                                                     |
| ---------- | -------------------------------------------------------------------------------------------- |
| OQ-EXP-001 | Is there an amount above which a second approval (for example the Business Owner) is needed? |
