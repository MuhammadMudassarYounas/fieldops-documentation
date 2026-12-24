# Assets — `Equipment__c`

Custom object for maintained equipment (ADR-003). Columns as on [Customers and properties](./customers-properties).

| Label             | API name                 | Type                                      | Req    | Notes                                                                                             | Source                   |
| ----------------- | ------------------------ | ----------------------------------------- | ------ | ------------------------------------------------------------------------------------------------- | ------------------------ |
| Asset name        | `Name`                   | Text (80)                                 | Yes    | For example "Chiller 2 — Roof"                                                                    | FR-AST-001.1             |
| Asset number      | `Asset_Number__c`        | Auto number                               | System | `AST-{000000}`                                                                                    | FR-AST-002.1             |
| Category          | `Category__c`            | Picklist (global: FO360 Asset Categories) | Yes    |                                                                                                   | FR-AST-001.1             |
| Property          | `Property__c`            | Lookup (Property)                         | Yes    | Filter: active properties; VR-AST-006 blocks new assets on inactive properties; delete restricted | FR-AST-003.1, VR-AST-006 |
| Service location  | `Service_Location__c`    | Lookup (Service location)                 | No     | Filter: same property                                                                             | VR-AST-003               |
| Status            | `Status__c`              | Picklist                                  | Yes    | Operational (default), Needs attention, Out of service, Decommissioned                            | AST status model         |
| Criticality       | `Criticality__c`         | Picklist (global: FO360 Priorities)       | Yes    | Default Medium                                                                                    | FR-REQ-004.1             |
| Manufacturer      | `Manufacturer__c`        | Text (80)                                 | No     |                                                                                                   | FR-AST-002.2             |
| Model             | `Model__c`               | Text (80)                                 | No     |                                                                                                   |                          |
| Serial number     | `Serial_Number__c`       | Text (80)                                 | No     |                                                                                                   | FR-AST-002.2             |
| Serial key        | `Serial_Key__c`          | Text (170), unique, external ID           | System | `UPPER(Manufacturer) + ':' + UPPER(Serial)`, set by automation; enforces VR-AST-005               | FR-AST-002.2             |
| Install date      | `Install_Date__c`        | Date                                      | No     |                                                                                                   | FR-AST-004.1             |
| Warranty start    | `Warranty_Start_Date__c` | Date                                      | No     |                                                                                                   | FR-AST-004.1             |
| Warranty end      | `Warranty_End_Date__c`   | Date                                      | No     |                                                                                                   | FR-AST-004.1             |
| Warranty provider | `Warranty_Provider__c`   | Text (80)                                 | No     |                                                                                                   | FR-AST-004.1             |
| Warranty status   | `Warranty_Status__c`     | Formula (text)                            | System | Unknown if no end date; Expired if before today; Expiring if within 60 days; else In warranty     | FR-AST-004.2             |
| Last service date | `Last_Service_Date__c`   | Date                                      | System | Set when a work order on this asset is closed                                                     | FR-AST-005.2             |
| Next planned date | `Next_Planned_Date__c`   | Date                                      | System | Earliest next due date of its active plans                                                        | FR-AST-005.2             |

Field history tracking: `Status__c`, `Property__c`, `Service_Location__c` (FR-AST-005.3).
