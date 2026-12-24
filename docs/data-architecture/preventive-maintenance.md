# Preventive maintenance

Columns as on [Customers and properties](./customers-properties).

## Maintenance plan — `Maintenance_Plan__c`

| Label                      | API name                      | Type                                | Req    | Notes                                                  | Source      |
| -------------------------- | ----------------------------- | ----------------------------------- | ------ | ------------------------------------------------------ | ----------- |
| Plan name                  | `Name`                        | Text (80)                           | Yes    |                                                        | FR-PM-001.1 |
| Plan number                | `Plan_Number__c`              | Auto number                         | System | `PMP-{00000}`                                          | FR-GEN-010  |
| Asset                      | `Equipment__c`                | Lookup (Equipment)                  | Cond   | Asset or property required; filter: not decommissioned | VR-PM-001   |
| Property                   | `Property__c`                 | Lookup (Property)                   | Yes    | Set from asset when chosen                             | VR-PM-001   |
| Work type                  | `Work_Type__c`                | Picklist                            | Yes    | Preventive (default), Inspection                       | FR-PM-001.2 |
| Instructions               | `Instructions__c`             | Long text (32,768)                  | Yes    |                                                        | FR-PM-001.2 |
| Required skills            | `Required_Skills__c`          | Multi-select (global: FO360 Skills) | No     |                                                        | FR-PM-001.2 |
| Estimated duration (hours) | `Estimated_Duration_Hours__c` | Number (4,2)                        | Yes    | Sets scheduled end on generated jobs                   | FR-PM-001.2 |
| Frequency                  | `Frequency_Interval__c`       | Number (3,0)                        | Yes    | 1 or more                                              | VR-PM-002   |
| Frequency unit             | `Frequency_Unit__c`           | Picklist                            | Yes    | Days, Weeks, Months, Years                             | FR-PM-002.1 |
| Schedule basis             | `Schedule_Basis__c`           | Picklist                            | Yes    | Fixed (default), Floating                              | FR-PM-002.3 |
| Start date                 | `Start_Date__c`               | Date                                | Yes    |                                                        | FR-PM-002.2 |
| End date                   | `End_Date__c`                 | Date                                | No     | After start                                            | VR-PM-003   |
| Lead time (days)           | `Lead_Time_Days__c`           | Number (2,0)                        | Yes    | 0–90, default 14                                       | VR-PM-004   |
| Next due date              | `Next_Due_Date__c`            | Date                                | System |                                                        | FR-PM-003.1 |
| Status                     | `Status__c`                   | Picklist                            | Yes    | Draft, Active, Paused, Ended                           | FR-PM-001.3 |

Index: `Status__c` + `Next_Due_Date__c` are the filters of the daily generation job (FR-PM-004.1).

## Plan checklist item — `Plan_Checklist_Item__c`

| Label            | API name              | Type                             | Req    | Notes          | Source      |
| ---------------- | --------------------- | -------------------------------- | ------ | -------------- | ----------- |
| Item number      | `Name`                | Auto number                      | System | `PCI-{000000}` |             |
| Plan             | `Maintenance_Plan__c` | Master-detail (Maintenance plan) | Yes    |                | FR-PM-001.2 |
| Sequence         | `Sequence__c`         | Number (3,0)                     | Yes    |                | FR-PM-001.2 |
| Item             | `Item_Text__c`        | Text (255)                       | Yes    |                | FR-PM-001.2 |
| Reading required | `Reading_Required__c` | Checkbox                         | Yes    |                | FR-PM-001.2 |
| Unit             | `Reading_Unit__c`     | Text (20)                        | No     |                | FR-PM-001.2 |
