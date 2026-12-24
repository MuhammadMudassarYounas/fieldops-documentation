# 05 Data Architecture

| Document information | Details                                                                    |
| -------------------- | -------------------------------------------------------------------------- |
| Document ID          | FO360-DAT-001                                                              |
| Version              | 1.2                                                                        |
| Status               | Draft for review                                                           |
| Parent documents     | [FO360-FRS-001](/functional-requirements/), [FO360-SEC-001](/permissions/) |
| Intended audience    | Salesforce architects, administrators, developers, QA                      |

::: info Status: In progress
The data model is drafted and awaiting review. The ERD must be approved before development starts (BRD section 14, risk _Incorrect object relationships_).
:::

## Purpose

This document defines every object, field, relationship and reference list that FieldOps 360 stores in Salesforce. It turns the business names used in the [FRS](/functional-requirements/) into exact Salesforce API names, types and rules, so that administrators and developers build the same thing.

## Contents

| Page                                               | Content                                                      |
| -------------------------------------------------- | ------------------------------------------------------------ |
| [Architecture decisions](./decisions)              | ADR-001 to ADR-008: why the model looks the way it does      |
| [Naming and modelling conventions](./conventions)  | API naming, field types, descriptions, picklists             |
| [Entity relationship diagram](./erd)               | All objects and how they connect                             |
| [Customers and properties](./customers-properties) | Account, Contact, Property, Service Location                 |
| [Assets](./assets)                                 | Equipment                                                    |
| [Requests and SLA](./requests-sla)                 | Maintenance Request, SLA Policy, SLA Breach, region settings |
| [Work orders and expenses](./work-orders)          | Work Order, Work Order Checklist Item, Expense               |
| [Technicians](./technicians)                       | Technician, Technician Skill, Technician Absence             |
| [Preventive maintenance](./preventive-maintenance) | Maintenance Plan, Plan Checklist Item                        |
| [Vendors](./vendors)                               | Vendor                                                       |
| [Platform objects and reference lists](./platform) | Settings, application log, global picklist value sets        |

## Object summary

| Business name             | API name                         | Kind            | Record name     | Sharing (see [record access](/permissions/record-access)) |
| ------------------------- | -------------------------------- | --------------- | --------------- | --------------------------------------------------------- |
| Customer                  | `Account` (record type Customer) | Standard        | Customer name   | Public Read/Write                                         |
| Contact                   | `Contact`                        | Standard        | Full name       | Controlled by Parent                                      |
| Property                  | `Property__c`                    | Custom          | Property name   | Public Read/Write                                         |
| Service location          | `Service_Location__c`            | Custom          | Location name   | Controlled by Parent                                      |
| Asset                     | `Equipment__c`                   | Custom          | Asset name      | Public Read/Write                                         |
| Maintenance request       | `Maintenance_Request__c`         | Custom          | `REQ-{000000}`  | Private                                                   |
| Work order                | `Work_Order__c`                  | Custom          | `WO-{000000}`   | Private                                                   |
| Work order checklist item | `Work_Order_Checklist_Item__c`   | Custom          | `WCI-{0000000}` | Controlled by Parent                                      |
| Expense                   | `Expense__c`                     | Custom          | `EXP-{000000}`  | Controlled by Parent                                      |
| Technician                | `Technician__c`                  | Custom          | Technician name | Public Read/Write                                         |
| Technician skill          | `Technician_Skill__c`            | Custom          | `TSK-{000000}`  | Controlled by Parent                                      |
| Technician absence        | `Technician_Absence__c`          | Custom          | `ABS-{000000}`  | Controlled by Parent                                      |
| Maintenance plan          | `Maintenance_Plan__c`            | Custom          | Plan name       | Public Read/Write                                         |
| Plan checklist item       | `Plan_Checklist_Item__c`         | Custom          | `PCI-{000000}`  | Controlled by Parent                                      |
| SLA policy                | `SLA_Policy__c`                  | Custom          | Policy name     | Public Read Only                                          |
| SLA breach                | `SLA_Breach__c`                  | Custom          | `SLB-{000000}`  | Controlled by Parent                                      |
| Vendor                    | `Vendor__c`                      | Custom          | Vendor name     | Public Read/Write                                         |
| Application log           | `Application_Log__c`             | Custom          | `LOG-{0000000}` | Private (admins only)                                     |
| Region settings           | `Service_Region_Setting__mdt`    | Custom metadata | Region          | —                                                         |
| FieldOps settings         | `FieldOps_Setting__mdt`          | Custom metadata | Setting name    | —                                                         |

## Data volume assumptions

Used to design indexes, sharing and batch jobs. To be confirmed in discovery.

| Object              | Records per year (medium client) | Records after 5 years |
| ------------------- | -------------------------------- | --------------------- |
| Maintenance request | 50,000                           | 250,000               |
| Work order          | 60,000                           | 300,000               |
| Checklist items     | 400,000                          | 2,000,000             |
| Expense             | 30,000                           | 150,000               |
| Equipment           | 5,000 total                      | 10,000                |
| Technicians         | 100 total                        | 150                   |

At these volumes, list views and reports must filter on indexed fields (status, dates, lookups), and work-order sharing for technicians must stay below 10,000 shares per user.

## Document history

| Version | Date       | Author                    | Change                                                                                                                    |
| ------- | ---------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 1.0     | 2026-12-23 | FieldOps 360 Project Team | Initial draft                                                                                                             |
| 1.1     | 2026-12-24 | FieldOps 360 Project Team | Customer email and work order totals added; vendor filter, log clean-up schedule, technician access and sharing corrected |
| 1.2     | 2026-12-24 | FieldOps 360 Project Team | Asset property lookup notes VR-AST-006 (new assets need an active property)                                               |
