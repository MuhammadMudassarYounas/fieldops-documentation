# Personas and permission sets

Each business role from the BRD becomes a **persona**: a licence, the shared profile, a place in the role hierarchy and one permission set group.

## Personas

| Persona              | BRD role | Licence (proposed)                           | Role in hierarchy    | Permission set group                                        |
| -------------------- | -------- | -------------------------------------------- | -------------------- | ----------------------------------------------------------- |
| System Administrator | UR-001   | Salesforce                                   | System Administrator | System Administrator profile + `FO360_System_Administrator` |
| Operations Manager   | UR-002   | Salesforce                                   | Operations Manager   | `FO360_Operations_Manager`                                  |
| Service Coordinator  | UR-003   | Salesforce                                   | Service Coordinator  | `FO360_Service_Coordinator`                                 |
| Field Technician     | UR-004   | Salesforce Platform (to confirm, OQ-TEC-001) | Field Technician     | `FO360_Field_Technician`                                    |
| Customer             | UR-005   | Experience Cloud (if portal, OQ-REQ-001)     | Customer (external)  | `FO360_Customer` (future)                                   |
| Vendor Manager       | UR-006   | Salesforce                                   | Vendor Manager       | `FO360_Vendor_Manager`                                      |
| Finance Manager      | UR-007   | Salesforce                                   | Finance Manager      | `FO360_Finance_Manager`                                     |
| Business Owner       | ST-001   | Salesforce                                   | Business Owner       | `FO360_Operations_Manager` (read focus)                     |
| Integration user     | —        | Salesforce Integration                       | None                 | `FO360_Integration` (future, section 11)                    |

All internal users except administrators use one profile: **FieldOps Minimum Access** (a copy of _Minimum Access – Salesforce_). The profile gives login only; it holds no object permissions (SP-002).

## Permission sets

Each permission set grants one capability. Groups combine them per persona.

| Permission set               | Grants                                                                                                                        |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `FO360_Base`                 | FieldOps 360 app, tabs, read access to customers, contacts, properties, service locations and assets                          |
| `FO360_Admin`                | Full access to every FieldOps 360 object, within the limits of the object access matrix, and application logs                 |
| `FO360_Operations_View_All`  | View All on customers, contacts, properties, assets, requests, work orders, technicians, plans, SLA breaches and expenses     |
| `FO360_Customer_Manage`      | Create and edit customers, contacts, properties, service locations                                                            |
| `FO360_Customer_Contract`    | Edit the customer SLA tier                                                                                                    |
| `FO360_Asset_Decommission`   | Custom permission `FO360_Decommission_Asset` and the Decommission flow                                                        |
| `FO360_Asset_Manage`         | Create and edit assets                                                                                                        |
| `FO360_Request_Manage`       | Create and edit maintenance requests                                                                                          |
| `FO360_Request_View`         | Read maintenance requests                                                                                                     |
| `FO360_WorkOrder_Manage`     | Create and edit all work orders and their checklist items                                                                     |
| `FO360_WorkOrder_View`       | Read work orders and their expenses                                                                                           |
| `FO360_WorkOrder_Technician` | Read and edit assigned work orders, checklist items and asset status; read the source request, technician skills and absences |
| `FO360_Technician_Admin`     | Create and edit technicians, skills and absences                                                                              |
| `FO360_Technician_Manage`    | Edit technicians; create and edit their skills                                                                                |
| `FO360_Technician_View`      | Read technicians                                                                                                              |
| `FO360_Absence_Manage`       | Create, edit and delete technician absences; read technician skills                                                           |
| `FO360_PM_Manage`            | Create and edit maintenance plans; create, edit and delete checklist templates                                                |
| `FO360_PM_View`              | Read maintenance plans and checklist templates                                                                                |
| `FO360_SLA_Admin`            | Create and edit SLA policies and business hours                                                                               |
| `FO360_SLA_View`             | Read SLA policies, SLA breaches and the customer SLA tier                                                                     |
| `FO360_SLA_Breach_Manage`    | Edit SLA breaches, to record the breach reason                                                                                |
| `FO360_Vendor_Manage`        | Create and edit all vendors (View All)                                                                                        |
| `FO360_Vendor_Approve`       | Edit the vendor status                                                                                                        |
| `FO360_Vendor_View`          | Read vendors                                                                                                                  |
| `FO360_Expense_Submit`       | Create and edit own draft expenses                                                                                            |
| `FO360_Expense_Approve`      | View all work orders and expenses; approve and reject expenses                                                                |
| `FO360_Cost_View`            | See cost fields on work orders and the customer tax number                                                                    |
| `FO360_Reports_Export`       | Export reports                                                                                                                |

## Permission set groups

| Permission set               | Ops Manager | Coordinator | Technician | Vendor Mgr | Finance Mgr | Admin |
| ---------------------------- | :---------: | :---------: | :--------: | :--------: | :---------: | :---: |
| `FO360_Base`                 |      ✓      |      ✓      |     ✓      |     ✓      |      ✓      |   ✓   |
| `FO360_Admin`                |             |             |            |            |             |   ✓   |
| `FO360_Operations_View_All`  |      ✓      |             |            |            |             |       |
| `FO360_Customer_Manage`      |      ✓      |      ✓      |            |            |             |   ✓   |
| `FO360_Customer_Contract`    |      ✓      |             |            |            |             |   ✓   |
| `FO360_Asset_Decommission`   |      ✓      |             |            |            |             |   ✓   |
| `FO360_Asset_Manage`         |      ✓      |      ✓      |            |            |             |   ✓   |
| `FO360_Request_Manage`       |      ✓      |      ✓      |            |            |             |   ✓   |
| `FO360_Request_View`         |             |             |            |            |      ✓      |       |
| `FO360_WorkOrder_Manage`     |      ✓      |      ✓      |            |            |             |   ✓   |
| `FO360_WorkOrder_View`       |             |             |            |     ✓      |      ✓      |       |
| `FO360_WorkOrder_Technician` |             |             |     ✓      |            |             |       |
| `FO360_Technician_Admin`     |             |             |            |            |             |   ✓   |
| `FO360_Technician_Manage`    |      ✓      |             |            |            |             |       |
| `FO360_Technician_View`      |      ✓      |      ✓      |     ✓      |            |      ✓      |       |
| `FO360_Absence_Manage`       |      ✓      |      ✓      |            |            |             |   ✓   |
| `FO360_PM_Manage`            |      ✓      |             |            |            |             |   ✓   |
| `FO360_PM_View`              |             |      ✓      |     ✓      |            |      ✓      |       |
| `FO360_SLA_Admin`            |             |             |            |            |             |   ✓   |
| `FO360_SLA_View`             |      ✓      |      ✓      |            |            |      ✓      |   ✓   |
| `FO360_SLA_Breach_Manage`    |      ✓      |             |            |            |             |   ✓   |
| `FO360_Vendor_Manage`        |             |             |            |     ✓      |             |   ✓   |
| `FO360_Vendor_Approve`       |      ✓      |             |            |            |             |       |
| `FO360_Vendor_View`          |      ✓      |      ✓      |            |            |      ✓      |       |
| `FO360_Expense_Submit`       |      ✓      |      ✓      |     ✓      |            |             |   ✓   |
| `FO360_Expense_Approve`      |      ✓      |             |            |            |      ✓      |   ✓   |
| `FO360_Cost_View`            |      ✓      |      ✓      |            |            |      ✓      |   ✓   |
| `FO360_Reports_Export`       |      ✓      |             |            |            |      ✓      |   ✓   |

Custom permissions for sensitive actions are added to these groups as shown in [Action permissions](./action-permissions).

::: tip Why groups
A new coordinator gets exactly one assignment: the `FO360_Service_Coordinator` group. Changing what all coordinators can do means changing the group once.
:::
