# Entity relationship diagram

::: warning Approval gate
The ERD must be approved before any object is built (BRD section 14).
:::

## Core model

```mermaid
erDiagram
    Account ||--o{ Contact : "has"
    Account ||--o{ Property__c : "owns"
    Property__c ||--o{ Service_Location__c : "contains (MD)"
    Service_Location__c |o--o{ Service_Location__c : "parent of"
    Property__c ||--o{ Equipment__c : "houses"
    Service_Location__c |o--o{ Equipment__c : "located in"
    Contact |o--o{ Property__c : "site contact"

    Account ||--o{ Maintenance_Request__c : "raises"
    Contact ||--o{ Maintenance_Request__c : "requester"
    Property__c ||--o{ Maintenance_Request__c : "at"
    Equipment__c |o--o{ Maintenance_Request__c : "about"
    SLA_Policy__c ||--o{ Maintenance_Request__c : "measures"
    Maintenance_Request__c ||--o{ SLA_Breach__c : "records (MD)"

    Maintenance_Request__c |o--o{ Work_Order__c : "fulfilled by"
    Maintenance_Plan__c |o--o{ Work_Order__c : "generates"
    Property__c ||--o{ Work_Order__c : "at"
    Equipment__c |o--o{ Work_Order__c : "on"
    Technician__c |o--o{ Work_Order__c : "lead technician"
    Vendor__c |o--o{ Work_Order__c : "subcontracted to"
    Work_Order__c ||--o{ Work_Order_Checklist_Item__c : "has (MD)"
    Work_Order__c ||--o{ Expense__c : "costs (MD)"
    Vendor__c |o--o{ Expense__c : "paid to"

    Technician__c ||--o{ Technician_Skill__c : "has (MD)"
    Technician__c ||--o{ Technician_Absence__c : "has (MD)"

    Equipment__c |o--o{ Maintenance_Plan__c : "planned for"
    Property__c ||--o{ Maintenance_Plan__c : "planned at"
    Maintenance_Plan__c ||--o{ Plan_Checklist_Item__c : "template (MD)"
```

`MD` marks master-detail relationships (ADR-006). All others are lookups.

## Relationships

| Child                     | Field                    | Parent              | Type          | Required    | If the parent is deleted                    |
| ------------------------- | ------------------------ | ------------------- | ------------- | ----------- | ------------------------------------------- |
| Contact                   | `AccountId`              | Account             | Standard      | Yes         | Standard behaviour                          |
| Property                  | `Customer__c`            | Account             | Lookup        | Yes         | Delete blocked                              |
| Property                  | `Site_Contact__c`        | Contact             | Lookup        | No          | Field cleared                               |
| Service location          | `Property__c`            | Property            | Master-detail | Yes         | Children deleted                            |
| Service location          | `Parent_Location__c`     | Service location    | Lookup        | No          | Delete blocked                              |
| Equipment                 | `Property__c`            | Property            | Lookup        | Yes         | Delete blocked                              |
| Equipment                 | `Service_Location__c`    | Service location    | Lookup        | No          | Field cleared                               |
| Maintenance request       | `Customer__c`            | Account             | Lookup        | Yes         | Delete blocked                              |
| Maintenance request       | `Requester__c`           | Contact             | Lookup        | Yes         | Delete blocked                              |
| Maintenance request       | `Property__c`            | Property            | Lookup        | Yes         | Delete blocked                              |
| Maintenance request       | `Service_Location__c`    | Service location    | Lookup        | No          | Field cleared                               |
| Maintenance request       | `Equipment__c`           | Equipment           | Lookup        | No          | Delete blocked                              |
| Maintenance request       | `SLA_Policy__c`          | SLA policy          | Lookup        | No          | Delete blocked                              |
| SLA breach                | `Maintenance_Request__c` | Maintenance request | Master-detail | Yes         | Not applicable (requests are never deleted) |
| Work order                | `Maintenance_Request__c` | Maintenance request | Lookup        | Conditional | Delete blocked                              |
| Work order                | `Maintenance_Plan__c`    | Maintenance plan    | Lookup        | Conditional | Delete blocked                              |
| Work order                | `Customer__c`            | Account             | Lookup        | Yes         | Delete blocked                              |
| Work order                | `Property__c`            | Property            | Lookup        | Yes         | Delete blocked                              |
| Work order                | `Service_Location__c`    | Service location    | Lookup        | No          | Field cleared                               |
| Work order                | `Equipment__c`           | Equipment           | Lookup        | No          | Delete blocked                              |
| Work order                | `Lead_Technician__c`     | Technician          | Lookup        | No          | Delete blocked                              |
| Work order                | `Vendor__c`              | Vendor              | Lookup        | No          | Delete blocked                              |
| Work order checklist item | `Work_Order__c`          | Work order          | Master-detail | Yes         | Not applicable                              |
| Expense                   | `Work_Order__c`          | Work order          | Master-detail | Yes         | Not applicable                              |
| Expense                   | `Vendor__c`              | Vendor              | Lookup        | Conditional | Delete blocked                              |
| Technician skill          | `Technician__c`          | Technician          | Master-detail | Yes         | Children deleted                            |
| Technician absence        | `Technician__c`          | Technician          | Master-detail | Yes         | Children deleted                            |
| Maintenance plan          | `Equipment__c`           | Equipment           | Lookup        | Conditional | Delete blocked                              |
| Maintenance plan          | `Property__c`            | Property            | Lookup        | Yes         | Delete blocked                              |
| Plan checklist item       | `Maintenance_Plan__c`    | Maintenance plan    | Master-detail | Yes         | Children deleted                            |

"Delete blocked" protects history: a property with requests cannot be deleted by mistake.

## Why the customer, property and asset are copied onto the work order

A work order stores its own `Customer__c`, `Property__c` and `Equipment__c` even though the request has them, because:

- preventive work orders have no request;
- reports and list views filter work orders directly by property and customer, using indexed lookups;
- technicians can open the property and its access instructions directly from the job. They also have read-only access to the source request (AS-002).
