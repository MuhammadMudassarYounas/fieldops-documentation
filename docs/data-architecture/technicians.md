# Technicians

Columns as on [Customers and properties](./customers-properties).

## Technician — `Technician__c`

| Label            | API name                   | Type                                     | Req    | Notes                                            | Source       |
| ---------------- | -------------------------- | ---------------------------------------- | ------ | ------------------------------------------------ | ------------ |
| Technician name  | `Name`                     | Text (80)                                | System | Copied from the user's full name                 | FR-TEC-001.1 |
| User             | `User__c`                  | Lookup (User)                            | Yes    | One technician per user                          | FR-TEC-001.1 |
| User key         | `User_Key__c`              | Text (18), unique, external ID           | System | The user's ID; enforces one technician per user  | FR-TEC-001.1 |
| Employee ID      | `Employee_ID__c`           | Text (30), unique, external ID           | Yes    |                                                  | VR-TEC-005   |
| Mobile           | `Mobile__c`                | Phone                                    | Yes    |                                                  | FR-TEC-001.1 |
| Home region      | `Home_Region__c`           | Picklist (global: FO360 Service Regions) | Yes    |                                                  | FR-TEC-006.3 |
| Status           | `Status__c`                | Picklist                                 | Yes    | Active, On leave, Inactive                       | FR-TEC-001.2 |
| Working days     | `Working_Days__c`          | Multi-select picklist                    | Yes    | Sunday … Saturday                                | FR-TEC-003.1 |
| Work start time  | `Work_Start_Time__c`       | Time                                     | Yes    | In the home region's time zone                   | FR-TEC-003.1 |
| Work end time    | `Work_End_Time__c`         | Time                                     | Yes    | After start                                      | FR-TEC-003.1 |
| Max jobs per day | `Max_Jobs_Per_Day__c`      | Number (2,0)                             | Yes    | Default from `FieldOps_Setting__mdt` (6)         | FR-TEC-003.3 |
| Open work orders | `Open_Work_Order_Count__c` | Number (4,0)                             | System | Maintained by automation (lookup, so no roll-up) | KPI-007      |

## Technician skill — `Technician_Skill__c`

| Label                | API name                  | Type                            | Req    | Notes                                                  | Source       |
| -------------------- | ------------------------- | ------------------------------- | ------ | ------------------------------------------------------ | ------------ |
| Skill number         | `Name`                    | Auto number                     | System | `TSK-{000000}`                                         |              |
| Technician           | `Technician__c`           | Master-detail (Technician)      | Yes    |                                                        | FR-TEC-002.1 |
| Skill                | `Skill__c`                | Picklist (global: FO360 Skills) | Yes    |                                                        | FR-TEC-002.1 |
| Level                | `Level__c`                | Picklist                        | Yes    | Trainee, Qualified, Expert                             | FR-TEC-002.1 |
| Certification expiry | `Certification_Expiry__c` | Date                            | No     |                                                        | FR-TEC-002.2 |
| Valid                | `Is_Valid__c`             | Formula (checkbox)              | System | True when expiry is blank or today or later            | FR-TEC-002.2 |
| Skill key            | `Skill_Key__c`            | Text (100), unique              | System | `TechnicianId:Skill`; one row per skill per technician | FR-TEC-002.1 |

## Technician absence — `Technician_Absence__c`

| Label          | API name        | Type                       | Req    | Notes                        | Source       |
| -------------- | --------------- | -------------------------- | ------ | ---------------------------- | ------------ |
| Absence number | `Name`          | Auto number                | System | `ABS-{000000}`               |              |
| Technician     | `Technician__c` | Master-detail (Technician) | Yes    |                              | FR-TEC-003.2 |
| Type           | `Type__c`       | Picklist                   | Yes    | Leave, Training, Sick, Other | FR-TEC-003.2 |
| Start          | `Start__c`      | Date/time                  | Yes    |                              | FR-TEC-003.2 |
| End            | `End__c`        | Date/time                  | Yes    | After start                  | VR-TEC-002   |
| Notes          | `Notes__c`      | Text area (255)            | No     |                              |              |

## How the assignment screen queries this data

For a work order with required skills _S_, scheduled from _start_ to _end_, a technician is offered when **all** of these are true (FR-TEC-006.2):

1. `Technician__c.Status__c = 'Active'`
2. For every skill in _S_, a `Technician_Skill__c` exists with that skill and `Is_Valid__c = true`
3. No `Technician_Absence__c` overlaps _start_–_end_

Clashes (FR-TEC-006.5) are open `Work_Order__c` records with the same `Lead_Technician__c` whose scheduled times overlap, or a time outside the working days and hours.
