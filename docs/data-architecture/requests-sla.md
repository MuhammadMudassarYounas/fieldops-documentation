# Requests and SLA

Columns as on [Customers and properties](./customers-properties).

## Maintenance request — `Maintenance_Request__c`

| Label                   | API name                    | Type                                        | Req    | Notes                                                                                                               | Source           |
| ----------------------- | --------------------------- | ------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Request number          | `Name`                      | Auto number                                 | System | `REQ-{000000}`                                                                                                      | FR-REQ-002.1     |
| Subject                 | `Subject__c`                | Text (120)                                  | Yes    |                                                                                                                     | FR-REQ-001.1     |
| Description             | `Description__c`            | Long text (32,768)                          | Yes    |                                                                                                                     | FR-REQ-001.1     |
| Customer                | `Customer__c`               | Lookup (Account)                            | Yes    | Set from property                                                                                                   | FR-REQ-001.2     |
| Property                | `Property__c`               | Lookup (Property)                           | Yes    | Filter: active                                                                                                      | VR-REQ-001       |
| Service location        | `Service_Location__c`       | Lookup (Service location)                   | No     | Filter: same property                                                                                               | VR-REQ-008       |
| Asset                   | `Equipment__c`              | Lookup (Equipment)                          | No     | Filter: same property, not decommissioned                                                                           | VR-AST-004       |
| Requester               | `Requester__c`              | Lookup (Contact)                            | Yes    | Filter: same customer and `Is_Authorised_Requester__c`                                                              | VR-REQ-002       |
| Channel                 | `Channel__c`                | Picklist                                    | Yes    | Phone, Email, WhatsApp, Customer portal, Walk-in, Internal, Preventive plan                                         | FR-REQ-001.4     |
| Received at             | `Received_At__c`            | Date/time                                   | Yes    | Default now; starts the SLA clock                                                                                   | FR-REQ-001.4     |
| Category                | `Category__c`               | Picklist (global: FO360 Service Categories) | Yes    |                                                                                                                     | FR-REQ-003.1     |
| Sub-category            | `Sub_Category__c`           | Dependent picklist                          | No     | Controlled by Category                                                                                              | FR-REQ-003.1     |
| Priority                | `Priority__c`               | Picklist (global: FO360 Priorities)         | Yes    |                                                                                                                     | FR-REQ-004.1     |
| Priority change reason  | `Priority_Change_Reason__c` | Text (255)                                  | Cond   | Required when priority changes after approval                                                                       | FR-REQ-004.3     |
| Status                  | `Status__c`                 | Picklist                                    | System | New, Under Review, Pending Information, Approved, In Progress, Resolved, Closed, Rejected, Cancelled                | Status model     |
| Is closed               | `Is_Closed__c`              | Formula (checkbox)                          | System | True for Closed, Rejected, Cancelled (KPI-002)                                                                      | KPI-002          |
| Reason                  | `Reason__c`                 | Picklist                                    | Cond   | Duplicate, Not covered by contract, Customer not authorised, Insufficient information, Withdrawn by customer, Other | FR-REQ-007.1     |
| Reason comment          | `Reason_Comment__c`         | Long text (32,768)                          | Cond   | Required when Reason = Other                                                                                        | VR-REQ-005       |
| Resolved at             | `Resolved_At__c`            | Date/time                                   | System | Used for auto-close after 3 days                                                                                    | FR-REQ-008.2     |
| SLA policy              | `SLA_Policy__c`             | Lookup (SLA policy)                         | System |                                                                                                                     | FR-SLA-001.3     |
| Response due            | `Response_Due__c`           | Date/time                                   | System |                                                                                                                     | FR-SLA-002.1     |
| Resolution due          | `Resolution_Due__c`         | Date/time                                   | System |                                                                                                                     | FR-SLA-003.1     |
| First response at       | `First_Response_At__c`      | Date/time                                   | System | First work order In Progress                                                                                        | SLA definitions  |
| Resolution at           | `Resolution_At__c`          | Date/time                                   | System | Last work order Completed                                                                                           | SLA definitions  |
| Paused since            | `Paused_Since__c`           | Date/time                                   | System | Set while the clock is paused                                                                                       | FR-SLA-002.3     |
| Paused business minutes | `Paused_Minutes__c`         | Number (9,0)                                | System | Total paused business time                                                                                          | KPI-005, KPI-006 |
| Response minutes        | `Response_Minutes__c`       | Number (9,0)                                | System | Business minutes to first response, minus pauses                                                                    | KPI-005          |
| Resolution minutes      | `Resolution_Minutes__c`     | Number (9,0)                                | System | Business minutes to resolution, minus pauses                                                                        | KPI-006          |
| SLA status              | `SLA_Status__c`             | Picklist                                    | System | On track, At risk, Paused, Breached, Met                                                                            | FR-SLA-004.1     |
| Response met            | `Response_Met__c`           | Checkbox                                    | System |                                                                                                                     | KPI-004          |
| Resolution met          | `Resolution_Met__c`         | Checkbox                                    | System |                                                                                                                     | KPI-004          |
| Open work orders        | `Open_Work_Order_Count__c`  | Number (4,0)                                | System | Maintained by automation; 0 triggers Resolved                                                                       | FR-REQ-008.2     |

Field history tracking: `Status__c`, `Priority__c`, `OwnerId`, `Reason__c`, `SLA_Status__c` (FR-GEN-020, BR-PR-007).

Indexes: `Status__c`, `Received_At__c`, `Customer__c`, `Property__c` (lookups are indexed automatically; request a custom index on `Status__c` if list views slow down).

## SLA policy — `SLA_Policy__c`

| Label                     | API name                     | Type                                | Req    | Notes                                                                 | Source       |
| ------------------------- | ---------------------------- | ----------------------------------- | ------ | --------------------------------------------------------------------- | ------------ |
| Policy name               | `Name`                       | Text (80)                           | Yes    | For example "High — Standard"                                         | FR-SLA-001.1 |
| Priority                  | `Priority__c`                | Picklist (global: FO360 Priorities) | Yes    |                                                                       | FR-SLA-001.1 |
| SLA tier                  | `SLA_Tier__c`                | Picklist                            | Yes    | Standard, Premium                                                     | FR-SLA-001.1 |
| Response target (hours)   | `Response_Target_Hours__c`   | Number (5,2)                        | Yes    | Greater than zero                                                     | VR-SLA-003   |
| Resolution target (hours) | `Resolution_Target_Hours__c` | Number (5,2)                        | Yes    | Greater than response target                                          | VR-SLA-001   |
| Clock                     | `Clock_Type__c`              | Picklist                            | Yes    | Business hours, 24/7                                                  | FR-SLA-001.1 |
| Active                    | `Active__c`                  | Checkbox                            | Yes    |                                                                       | VR-SLA-002   |
| Effective from            | `Effective_From__c`          | Date/time                           | Yes    | Policy applies to requests received after this                        | FR-SLA-001.4 |
| Active key                | `Active_Key__c`              | Text (50), unique                   | System | `Priority:Tier` when active, blank when inactive; enforces VR-SLA-002 | VR-SLA-002   |

## SLA breach — `SLA_Breach__c`

| Label         | API name                 | Type                                | Req    | Notes                                        | Source       |
| ------------- | ------------------------ | ----------------------------------- | ------ | -------------------------------------------- | ------------ |
| Breach number | `Name`                   | Auto number                         | System | `SLB-{000000}`                               |              |
| Request       | `Maintenance_Request__c` | Master-detail (Maintenance request) | Yes    |                                              | FR-SLA-005.1 |
| Target        | `Target_Type__c`         | Picklist                            | Yes    | Response, Resolution                         | FR-SLA-005.1 |
| Due at        | `Due_At__c`              | Date/time                           | Yes    |                                              | FR-SLA-005.1 |
| Breached at   | `Breached_At__c`         | Date/time                           | Yes    |                                              | FR-SLA-005.1 |
| Minutes late  | `Minutes_Late__c`        | Number (9,0)                        | System | Updated when the target is finally met       | FR-SLA-005.1 |
| Breach reason | `Breach_Reason__c`       | Long text (32,768)                  | No     | Custom permission `FO360_Explain_SLA_Breach` | FR-SLA-005.3 |

Deletion is blocked for all users by a trigger (SP-005).

## Region settings — `Service_Region_Setting__mdt`

One record per value of the **FO360 Service Regions** value set (ADR-007, ADR-008).

| Label               | API name                 | Type      | Notes                                      |
| ------------------- | ------------------------ | --------- | ------------------------------------------ |
| Region              | `Region__c`              | Text (80) | Must equal the picklist value              |
| Business hours name | `Business_Hours_Name__c` | Text (80) | Name of the standard Business Hours record |
| Time zone           | `Time_Zone__c`           | Text (40) | IANA name, for example `Asia/Dubai`        |
| Country             | `Country__c`             | Text (80) |                                            |
