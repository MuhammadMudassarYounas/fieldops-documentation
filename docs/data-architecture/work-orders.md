# Work orders and expenses

Columns as on [Customers and properties](./customers-properties).

## Work order — `Work_Order__c`

| Label                  | API name                    | Type                                        | Req    | Notes                                                                                  | Source       |
| ---------------------- | --------------------------- | ------------------------------------------- | ------ | -------------------------------------------------------------------------------------- | ------------ |
| Work order number      | `Name`                      | Auto number                                 | System | `WO-{000000}`                                                                          | FR-WO-002.1  |
| Source request         | `Maintenance_Request__c`    | Lookup (Maintenance request)                | Cond   | Required unless plan is set or work type is Internal                                   | VR-WO-001    |
| Maintenance plan       | `Maintenance_Plan__c`       | Lookup (Maintenance plan)                   | Cond   |                                                                                        | FR-PM-004.3  |
| Plan due date          | `Plan_Due_Date__c`          | Date                                        | Cond   | The due date this preventive job covers                                                | FR-PM-004.3  |
| Plan due key           | `Plan_Due_Key__c`           | Text (40), unique, external ID              | System | `PlanId:DueDate`; makes a second job for the same plan and date impossible             | FR-PM-004.2  |
| Work type              | `Work_Type__c`              | Picklist                                    | Yes    | Corrective, Emergency, Preventive, Inspection, Installation, Internal                  | FR-WO-001.1  |
| Customer               | `Customer__c`               | Lookup (Account)                            | Yes    | Copied from source                                                                     | ERD note     |
| Property               | `Property__c`               | Lookup (Property)                           | Yes    | Copied from source                                                                     | ERD note     |
| Service location       | `Service_Location__c`       | Lookup (Service location)                   | No     |                                                                                        |              |
| Asset                  | `Equipment__c`              | Lookup (Equipment)                          | No     |                                                                                        |              |
| Category               | `Category__c`               | Picklist (global: FO360 Service Categories) | Yes    |                                                                                        |              |
| Priority               | `Priority__c`               | Picklist (global: FO360 Priorities)         | Yes    |                                                                                        |              |
| Instructions           | `Instructions__c`           | Long text (32,768)                          | Yes    |                                                                                        | FR-WO-003.2  |
| Required skills        | `Required_Skills__c`        | Multi-select (global: FO360 Skills)         | No     |                                                                                        | FR-WO-003.2  |
| Scheduled start        | `Scheduled_Start__c`        | Date/time                                   | Cond   | Required from Scheduled onward                                                         | FR-WO-003.1  |
| Scheduled end          | `Scheduled_End__c`          | Date/time                                   | Cond   | After start                                                                            | VR-WO-002    |
| Lead technician        | `Lead_Technician__c`        | Lookup (Technician)                         | System | Set by the assignment screen; filter: Active                                           | FR-WO-004.1  |
| Assigned at            | `Assigned_At__c`            | Date/time                                   | System | Measures approval-to-assignment time                                                   | FR-TEC-006.6 |
| Clash override reason  | `Clash_Override_Reason__c`  | Text (255)                                  | Cond   |                                                                                        | FR-TEC-006.5 |
| Vendor                 | `Vendor__c`                 | Lookup (Vendor)                             | No     | Filter: `Is_Usable__c` (approved, insurance not expired)                               | FR-WO-004.2  |
| Status                 | `Status__c`                 | Picklist                                    | System | New, Scheduled, Assigned, Accepted, In Progress, On Hold, Completed, Closed, Cancelled | Status model |
| Is closed              | `Is_Closed__c`              | Formula (checkbox)                          | System | Closed or Cancelled                                                                    | KPI-010      |
| Hold reason            | `Hold_Reason__c`            | Picklist                                    | Cond   | Awaiting parts, Awaiting customer access, Awaiting vendor, Safety issue, Other         | VR-WO-004    |
| Status reason          | `Status_Reason__c`          | Long text (32,768)                          | Cond   | Decline, return-for-rework or cancellation reason                                      | FR-WO-005.1  |
| Actual start           | `Actual_Start__c`           | Date/time                                   | System |                                                                                        | FR-WO-005.2  |
| Actual end             | `Actual_End__c`             | Date/time                                   | System |                                                                                        | FR-WO-006.1  |
| Resolution code        | `Resolution_Code__c`        | Picklist                                    | Cond   | Fixed, Temporary fix, Parts replaced, No fault found, Referred to vendor               | VR-WO-003    |
| Work performed         | `Work_Performed__c`         | Long text (32,768)                          | Cond   |                                                                                        | VR-WO-003    |
| Estimated cost         | `Estimated_Cost__c`         | Currency (16,2)                             | No     | Hidden from technicians                                                                | FR-WO-007.1  |
| Actual cost            | `Actual_Cost__c`            | Roll-up summary                             | System | SUM `Expense__c.Amount__c` where Status = Approved                                     | FR-WO-007.1  |
| Cost variance          | `Cost_Variance__c`          | Formula (currency)                          | System | Actual − Estimated                                                                     | FR-WO-007.2  |
| Customer confirmation  | `Customer_Confirmation__c`  | Picklist                                    | Cond   | Confirmed, Not reached, Disputed; required to close                                    | FR-WO-008.3  |
| Verified by            | `Verified_By__c`            | Lookup (User)                               | System |                                                                                        | FR-WO-008.1  |
| Verified at            | `Verified_At__c`            | Date/time                                   | System |                                                                                        | FR-WO-008.1  |
| Checklist open items   | `Open_Checklist_Items__c`   | Roll-up summary                             | System | COUNT checklist items where Result is blank                                            | VR-PM-006    |
| Failed checklist items | `Failed_Checklist_Items__c` | Roll-up summary                             | System | COUNT checklist items where Result = Fail                                              | FR-PM-005.3  |

Field history tracking: `Status__c`, `Lead_Technician__c`, `Priority__c`, `Scheduled_Start__c`, `OwnerId`.

## Work order checklist item — `Work_Order_Checklist_Item__c`

| Label            | API name              | Type                       | Req    | Notes                          | Source      |
| ---------------- | --------------------- | -------------------------- | ------ | ------------------------------ | ----------- |
| Item number      | `Name`                | Auto number                | System | `WCI-{0000000}`                |             |
| Work order       | `Work_Order__c`       | Master-detail (Work order) | Yes    |                                | FR-PM-005.1 |
| Sequence         | `Sequence__c`         | Number (3,0)               | Yes    | Display order                  | FR-PM-005.1 |
| Item             | `Item_Text__c`        | Text (255)                 | Yes    | Copied from the plan template  | FR-PM-005.1 |
| Result           | `Result__c`           | Picklist                   | Cond   | Pass, Fail, Not applicable     | FR-PM-005.1 |
| Reading required | `Reading_Required__c` | Checkbox                   | Yes    |                                | FR-PM-005.1 |
| Reading          | `Reading__c`          | Number (12,3)              | Cond   | Required when reading required | FR-PM-005.1 |
| Unit             | `Reading_Unit__c`     | Text (20)                  | No     | For example °C, bar, A         | FR-PM-005.1 |
| Comment          | `Comment__c`          | Text area (255)            | No     |                                | FR-PM-005.1 |

## Expense — `Expense__c`

| Label            | API name              | Type                       | Req    | Notes                                                                                | Source       |
| ---------------- | --------------------- | -------------------------- | ------ | ------------------------------------------------------------------------------------ | ------------ |
| Expense number   | `Name`                | Auto number                | System | `EXP-{000000}`                                                                       | FR-GEN-010   |
| Work order       | `Work_Order__c`       | Master-detail (Work order) | Yes    | Not reparentable                                                                     | FR-EXP-002.1 |
| Type             | `Type__c`             | Picklist                   | Yes    | Labour, Materials, Subcontractor, Equipment hire, Travel, Other                      | FR-EXP-001.2 |
| Amount           | `Amount__c`           | Currency (16,2)            | Yes    | Greater than zero                                                                    | VR-EXP-001   |
| Expense date     | `Expense_Date__c`     | Date                       | Yes    | Not in the future                                                                    | VR-EXP-002   |
| Vendor           | `Vendor__c`           | Lookup (Vendor)            | Cond   | Required for Subcontractor; filter: `Is_Usable__c` (approved, insurance not expired) | VR-EXP-003   |
| Description      | `Description__c`      | Text (255)                 | Yes    |                                                                                      | FR-EXP-001.1 |
| Receipt attached | `Receipt_Attached__c` | Checkbox                   | System | Set when a file is attached                                                          | VR-EXP-004   |
| Submitted by     | `Submitted_By__c`     | Lookup (User)              | System | Master-detail children have no owner, so the submitter is stored                     | VR-EXP-005   |
| Status           | `Status__c`           | Picklist                   | System | Draft, Submitted, Approved, Rejected                                                 | FR-EXP-003.1 |
| Approved by      | `Approved_By__c`      | Lookup (User)              | System |                                                                                      | FR-EXP-003.2 |
| Approved at      | `Approved_At__c`      | Date/time                  | System |                                                                                      | FR-EXP-003.2 |
| Rejection reason | `Rejection_Reason__c` | Long text (32,768)         | Cond   |                                                                                      | FR-EXP-003.1 |
