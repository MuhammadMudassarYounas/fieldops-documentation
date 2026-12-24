# Reports and dashboards

## Purpose and traceability

Give each role the numbers it needs to run the operation, from a technician's own workload to monthly SLA compliance for management. Every figure follows a KPI definition from the BRD.

| BRD item                 | Delivered by                 |
| ------------------------ | ---------------------------- |
| SC-012                   | This module                  |
| FR-REP-001 to FR-REP-005 | Reports and dashboards below |
| KPI-001 to KPI-012       | KPI definitions              |
| BP-009, BO-006           | Role-based dashboards        |

Detailed report designs (filters, groupings, chart types) are specified in [10 Reports & Analytics](/reports/).

## Authorized users

Who can do what in this module. ✓ means allowed. The full rules are in [04 User Roles & Permissions](/permissions/), which wins if the two ever differ.

| Action                           | Ops Manager | Coordinator | Technician | Vendor Mgr | Finance Mgr | Admin |
| -------------------------------- | :---------: | :---------: | :--------: | :--------: | :---------: | :---: |
| Operations dashboard             |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| Coordinator workboard            |      ✓      |      ✓      |     —      |     —      |      —      |   ✓   |
| SLA performance dashboard        |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| Technician home                  |      —      |      —      |     ✓      |     —      |      —      |   ✓   |
| Cost overview dashboard          |      ✓      |      —      |     —      |     —      |      ✓      |   ✓   |
| Preventive maintenance dashboard |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| Export a report to Excel         |      —      |      —      |     —      |     —      |      —      |   ✓   |

The Business Owner sees the Operations dashboard and SLA performance dashboards through the Operations Manager group. Every report shows only records the viewer can access (FR-REP-006.1). Export is given per user, as each client decides (FR-REP-006.2).

## Preconditions

What must already be true before a user can start the work in this module.

| ID         | Precondition                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------ |
| PC-REP-001 | The modules that feed a KPI are live and hold data: requests, work orders, SLA and expenses.           |
| PC-REP-002 | The user has their persona's permission set group, which opens the dashboard folders for that persona. |
| PC-REP-003 | For cost KPIs, the company currency is set (decision ADR-005).                                         |

## User stories

| ID         | Story                                                                                                                | Requirements             |
| ---------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| US-REP-001 | As an **Operations Manager**, I want one dashboard showing today's operation, so that I spot problems early.         | FR-REP-001 to FR-REP-004 |
| US-REP-002 | As a **Business Owner**, I want monthly SLA compliance per customer, so that I can discuss performance with clients. | FR-REP-003               |
| US-REP-003 | As a **Finance Manager**, I want maintenance cost by customer, property and category, so that I can control budgets. | FR-REP-005               |

## KPI definitions

KPI-011 and KPI-012 are new, added for the [Operations dashboard](./operations-dashboard); they must be confirmed in the BRD review.

| KPI     | Name                              | Definition                                                                              | Source      | Default period |
| ------- | --------------------------------- | --------------------------------------------------------------------------------------- | ----------- | -------------- |
| KPI-001 | Total Requests                    | Requests with Received at in the period                                                 | Requests    | This month     |
| KPI-002 | Open Requests                     | Requests not Closed, Rejected or Cancelled                                              | Requests    | Now            |
| KPI-003 | Completed Work Orders             | Work orders Closed in the period                                                        | Work orders | This month     |
| KPI-004 | SLA Compliance                    | Requests that met both targets ÷ requests with an SLA that finished in the period × 100 | Requests    | This month     |
| KPI-005 | Average Response Time             | Average response time in business hours, excluding paused time                          | Requests    | This month     |
| KPI-006 | Average Resolution Time           | Average resolution time in business hours, excluding paused time                        | Requests    | This month     |
| KPI-007 | Technician Workload               | Open work orders assigned per active technician                                         | Work orders | Now            |
| KPI-008 | Maintenance Cost                  | Sum of Approved expenses, in company currency                                           | Expenses    | This month     |
| KPI-009 | Preventive Maintenance Completion | Preventive work orders Closed ÷ Preventive work orders due in the period × 100          | Work orders | This month     |
| KPI-010 | Overdue Work Orders               | Open work orders past their request's resolution due, or past scheduled end             | Work orders | Now            |
| KPI-011 | Critical Open Requests            | Open requests with priority Critical                                                    | Requests    | Now            |
| KPI-012 | Pending Work Orders               | Work orders with status New, Scheduled or Assigned (OQ-DASH-001)                        | Work orders | Now            |

## Detailed requirements

::: tip New requirement
`FR-REP-006` is new in this specification. It applies NFR-001 (security) to reports and must be confirmed in the BRD review.
:::

| ID           | Requirement                                                                                                                       | Priority |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-REP-001.1 | Managers shall see request counts by status, category, priority, channel and customer.                                            | High     |
| FR-REP-002.1 | Managers shall see work orders by status, work type and technician, and work orders closed per week.                              | High     |
| FR-REP-003.1 | Managers shall see KPI-004 to KPI-006 by month, customer, priority and category, and a list of breaches with reasons.             | High     |
| FR-REP-004.1 | Coordinators and managers shall see KPI-007 per technician, and jobs per technician per day for the next 7 days.                  | High     |
| FR-REP-005.1 | Finance and Operations Managers shall see KPI-008 by customer, property, category and expense type, and estimated vs actual cost. | Medium   |
| FR-REP-006.1 | Every report shall show data only from records the viewer can access.                                                             | High     |
| FR-REP-006.2 | Every report shall be exportable to Excel by users with export permission.                                                        | Medium   |

## Dashboards

| Dashboard                                      | Audience                           | Content                                                                                                               |
| ---------------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [Operations dashboard](./operations-dashboard) | Operations Manager, Business Owner | Specified in full in [MOD-001](./operations-dashboard): KPI-001 to KPI-012 cards and charts, filters, latest requests |
| Coordinator workboard                          | Service Coordinators               | New and Pending requests, at-risk SLAs, unassigned work orders, technician workload                                   |
| SLA performance                                | Operations Manager, Business Owner | KPI-004 to KPI-006 trends by month, customer and priority                                                             |
| Technician home                                | Field Technicians                  | My jobs today, my open jobs, my completed jobs this month                                                             |
| Cost overview                                  | Finance Manager                    | KPI-008 trends, cost by customer and category, expenses awaiting approval                                             |
| Preventive maintenance                         | Operations Manager                 | KPI-009, plans due in 30 days, failed checklist items                                                                 |

## User journey

### UJ-REP-001 — Morning check by the Operations Manager

| Step | Actor       | Action                                                  | System response                                                                     |
| ---- | ----------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 1    | Ops Manager | Opens the **Operations dashboard**                      | Shows KPI-001 to KPI-004, KPI-010, open requests by priority and breaches this week |
| 2    | Ops Manager | Clicks a chart segment, for example Overdue work orders | Opens the underlying report with that filter                                        |
| 3    | Ops Manager | Opens a record from the report                          | Shows the record, if the user can access it                                         |
| 4    | Ops Manager | If they have export permission, exports the report      | Downloads an Excel file                                                             |

### UJ-REP-002 — A technician starts the day

| Step | Actor      | Action                                                 | System response                                                    |
| ---- | ---------- | ------------------------------------------------------ | ------------------------------------------------------------------ |
| 1    | Technician | Opens **Technician home** in the Salesforce mobile app | Shows my jobs today, my open jobs and my completed jobs this month |
| 2    | Technician | Taps a job                                             | Opens the work order                                               |

## Buttons and actions

| Button or action | Where           | Who sees it                  | What it does                      | Rules        |
| ---------------- | --------------- | ---------------------------- | --------------------------------- | ------------ |
| Refresh          | Every dashboard | Everyone who can open it     | Reloads the data                  | —            |
| Click a chart    | Every dashboard | Everyone who can open it     | Opens the report behind the chart | FR-REP-006.1 |
| Export           | Report page     | Users with export permission | Downloads the report to Excel     | FR-REP-006.2 |

## Acceptance criteria

| ID         | Given                                                          | When                                    | Then                       |
| ---------- | -------------------------------------------------------------- | --------------------------------------- | -------------------------- |
| AC-REP-001 | 10 requests in the month: 8 met SLA, 2 breached                | The manager opens SLA performance       | KPI-004 shows 80%          |
| AC-REP-002 | Technician A has 3 open work orders                            | The coordinator opens the workboard     | A's workload shows 3       |
| AC-REP-003 | A technician without access to customer X's work orders        | They open any report                    | No customer X data appears |
| AC-REP-004 | Approved expenses of 100 and 200, and a Rejected expense of 50 | The Finance Manager opens Cost overview | KPI-008 shows 300          |
