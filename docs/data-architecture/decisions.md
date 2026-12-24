# Architecture decisions

Each decision records the context, the choice and its consequences. A decision is changed only by a new ADR that supersedes it.

## ADR-001 — Custom objects instead of Salesforce Field Service objects

|              |                                                                                                                                                                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status       | Proposed                                                                                                                                                                                                                                                                        |
| Context      | Salesforce has standard `WorkOrder`, `Asset`, `Location` and `ServiceAppointment` objects. The BRD excludes recreating Salesforce Field Service (section 6.2), and FieldOps 360 needs its own reference formats (`WO-000456`), status models and sharing.                       |
| Decision     | Build requests, work orders, assets, properties and technicians as **custom objects**.                                                                                                                                                                                          |
| Consequences | Full control of numbering, statuses, sharing and field names; the app works in any org edition with custom objects. Standard Field Service features (scheduling optimiser, mobile app offline) are not available; a later migration to Field Service would need a data mapping. |

## ADR-002 — Standard Account and Contact for customers

|              |                                                                                                                                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status       | Proposed                                                                                                                                                                                                         |
| Context      | Customers and their people are core CRM data that other teams and integrations already use.                                                                                                                      |
| Decision     | Customers are `Account` records of record type **Customer**; their people are standard `Contact` records.                                                                                                        |
| Consequences | Duplicate rules, Experience Cloud users (for a future portal) and integrations work out of the box. The **Customer** record type keeps FieldOps fields separate from any other use of Account in a client's org. |

## ADR-003 — Custom object named `Equipment__c` for assets

|              |                                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------- |
| Status       | Proposed                                                                                                         |
| Context      | A custom object called `Asset__c` would be confused with the standard `Asset` object in Setup, reports and code. |
| Decision     | API name `Equipment__c`, label **Equipment**. Business documents keep the word "asset".                          |
| Consequences | No name clash. This document maps "asset" to `Equipment__c` everywhere.                                          |

## ADR-004 — No namespace prefix for release 1

|              |                                                                                                                                                             |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status       | Proposed                                                                                                                                                    |
| Context      | A namespace requires a managed package. BRD constraint: custom functionality must not conflict with existing configuration.                                 |
| Decision     | Deploy unmanaged, without a namespace. Before deploying into a client org, run a name-collision check of all FieldOps API names against the org's metadata. |
| Consequences | Simple deployment with the Salesforce CLI. If FieldOps 360 is later sold as an AppExchange package, every API name gets a namespace (a one-time change).    |

## ADR-005 — Multi-currency

|              |                                                                                                                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status       | **Needs client approval**                                                                                                                                                 |
| Context      | FR-GEN-051 needs AED, SAR, USD, EUR and GBP. Salesforce multi-currency adds `CurrencyIsoCode` to every record.                                                            |
| Decision     | Enable multi-currency in the org, with the client's corporate currency as the base.                                                                                       |
| Consequences | **Enabling multi-currency cannot be undone.** Roll-up summaries convert to the parent's currency. Advanced currency management (dated rates) is not needed for release 1. |

## ADR-006 — Master-detail for records that cannot exist alone

|              |                                                                                                                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status       | Proposed                                                                                                                                                                                    |
| Context      | Checklist items, expenses, skills, absences, service locations and SLA breaches have no meaning without their parent.                                                                       |
| Decision     | Use **master-detail** for these; **lookup** everywhere else.                                                                                                                                |
| Consequences | Children inherit sharing (matches the record access design), cascade-delete with the parent, and support roll-up summaries (for example Work order Actual cost = sum of approved expenses). |

## ADR-007 — Configuration in custom metadata

|              |                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| Status       | Proposed                                                                                                      |
| Context      | Values such as the receipt limit, auto-close days, At-risk threshold and region time zones change per client. |
| Decision     | Store them in custom metadata types (`FieldOps_Setting__mdt`, `Service_Region_Setting__mdt`), not in code.    |
| Consequences | Settings are deployable, testable and visible in Setup; changing them needs no code change.                   |

## ADR-008 — Business hours and holidays use standard Salesforce objects

|              |                                                                                                                                                                                                                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status       | Proposed                                                                                                                                                                                                               |
| Context      | SLA deadlines must respect working days, hours and holidays per region (BP-PR-005).                                                                                                                                    |
| Decision     | Use standard **Business Hours** and **Holidays**, one Business Hours record per service region, linked through `Service_Region_Setting__mdt`. Deadlines are calculated with the standard `BusinessHours` Apex methods. |
| Consequences | Administrators maintain calendars in Setup; holiday changes apply without deployment.                                                                                                                                  |
