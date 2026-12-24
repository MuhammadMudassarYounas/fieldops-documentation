# Platform objects and reference lists

## FieldOps settings — `FieldOps_Setting__mdt`

One record, `Default`, holds the configurable values (ADR-007).

| Label                        | API name                        | Type          | Default | Used by      |
| ---------------------------- | ------------------------------- | ------------- | ------- | ------------ |
| Request auto-close days      | `Request_Auto_Close_Days__c`    | Number (2,0)  | 3       | FR-REQ-008.2 |
| SLA at-risk threshold (%)    | `SLA_At_Risk_Percent__c`        | Number (3,0)  | 75      | FR-SLA-004.1 |
| SLA check interval (minutes) | `SLA_Check_Interval_Minutes__c` | Number (3,0)  | 15      | FR-SLA-004.2 |
| Receipt limit                | `Receipt_Limit__c`              | Number (10,2) | 100     | FR-EXP-001.3 |
| Default plan lead time       | `Default_Lead_Time_Days__c`     | Number (2,0)  | 14      | FR-PM-004.1  |
| Default max jobs per day     | `Default_Max_Jobs__c`           | Number (2,0)  | 6       | FR-TEC-003.3 |
| Warranty expiring window     | `Warranty_Expiring_Days__c`     | Number (3,0)  | 60      | FR-AST-004.2 |
| Log retention days           | `Log_Retention_Days__c`         | Number (3,0)  | 90      | FR-GEN-061   |

## Application log — `Application_Log__c`

Records unexpected errors and integration failures for the support team (FR-GEN-061, NFR-003). Visible to administrators only.

| Label       | API name         | Type               | Notes                          |
| ----------- | ---------------- | ------------------ | ------------------------------ |
| Log number  | `Name`           | Auto number        | `LOG-{0000000}`                |
| Severity    | `Severity__c`    | Picklist           | Error, Warning, Info           |
| Source      | `Source__c`      | Text (255)         | Class and method, or Flow name |
| Message     | `Message__c`     | Long text (32,768) |                                |
| Stack trace | `Stack_Trace__c` | Long text (32,768) |                                |
| Record ID   | `Record_Id__c`   | Text (18)          | The record being processed     |
| User        | `User__c`        | Lookup (User)      |                                |

A scheduled job runs daily at 02:00 and deletes logs older than `Log_Retention_Days__c` (default 90 days).

## Global value sets

Shared picklist values, defined once (see [conventions](./conventions#picklists)).

| Value set                | Values                                                                                                                        | Used on                                                |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| FO360 Priorities         | Critical, High, Medium, Low                                                                                                   | Request, work order, SLA policy, equipment criticality |
| FO360 Service Categories | HVAC, Electrical, Plumbing, Civil & carpentry, Lift & escalator, Fire & safety, Cleaning, Pest control, General               | Request, work order, vendor                            |
| FO360 Asset Categories   | HVAC, Electrical, Plumbing, Lift & escalator, Fire & safety, Generator, Pumps, Building fabric, Other                         | Equipment                                              |
| FO360 Skills             | HVAC, Electrical, Plumbing, Carpentry, Lift & escalator, Fire & safety, Generator, Pest control, General maintenance          | Technician skill, work order, plan                     |
| FO360 Service Regions    | Client-specific, for example Dubai North, Dubai South, Abu Dhabi, Riyadh                                                      | Property, technician, vendor, region settings          |
| FO360 Countries          | United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, United States, United Kingdom, Germany, France, Netherlands | Account, property                                      |

## Field history and audit

| Object              | Tracked fields                                            |
| ------------------- | --------------------------------------------------------- |
| Maintenance request | Status, Priority, Owner, Reason, SLA status               |
| Work order          | Status, Lead technician, Priority, Scheduled start, Owner |
| Equipment           | Status, Property, Service location                        |
| Expense             | Status, Amount                                            |
| Account (Customer)  | Customer status, Customer type, SLA tier                  |

Salesforce keeps field history for 18 months by default. If the client needs longer, Field Audit Trail is a separate licence (to be confirmed).
