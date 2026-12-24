# Operations dashboard

| Module information | Details |
| ------------------ | ------- |
| Module ID          | MOD-001 |
| Module code        | DASH    |
| Priority           | High    |

## Purpose and traceability

Give management one screen with the state of maintenance operations: requests, work orders, technician workload, SLA compliance and cost. Every figure respects the viewer's access, and every figure opens the records behind it.

| BRD item                 | Delivered by                                                                   |
| ------------------------ | ------------------------------------------------------------------------------ |
| SC-012, BO-006, BP-009   | This module                                                                    |
| FR-REP-001 to FR-REP-005 | The figures on this dashboard                                                  |
| KPI-001 to KPI-012       | Cards and charts (see [KPI definitions](./reports-dashboards#kpi-definitions)) |

The other dashboards (Coordinator workboard, Technician home, SLA performance, Cost overview, Preventive maintenance) are specified in [Reports and dashboards](./reports-dashboards). The report behind each component is specified in [10 Reports & Analytics](/reports/operations-dashboard).

## Authorized users

| User                 | Dashboard                                                | Sees                                          |
| -------------------- | -------------------------------------------------------- | --------------------------------------------- |
| System Administrator | Operations dashboard                                     | The full dashboard                            |
| Operations Manager   | Operations dashboard                                     | All operational metrics, including cost       |
| Business Owner       | Operations dashboard                                     | The same as the Operations Manager, read only |
| Service Coordinator  | [Coordinator workboard](./reports-dashboards#dashboards) | Request and work-order metrics; no cost       |
| Field Technician     | [Technician home](./reports-dashboards#dashboards)       | Their own jobs only                           |
| Finance Manager      | [Cost overview](./reports-dashboards#dashboards)         | Maintenance cost                              |
| Vendor Manager       | —                                                        | No dashboard in release 1                     |
| Customer             | —                                                        | Not part of the internal dashboards           |

Within any dashboard, each person sees only the records they can access (BR-DASH-001).

## Preconditions

| ID          | Precondition                                                                                                                                                    |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PC-DASH-001 | The modules that feed a component are live. Each component is added by the pull request of the module that provides its data (see [Build order](#build-order)). |
| PC-DASH-002 | The user has their persona's permission set group, which opens the dashboard folder for that persona.                                                           |
| PC-DASH-003 | For cost components, the company currency is set (decision ADR-005).                                                                                            |
| PC-DASH-004 | The dashboard runs as the logged-in viewer, so figures follow their access (OQ-DASH-003).                                                                       |

## User stories

| ID          | Story                                                                                                                                         | Requirements               |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| US-DASH-001 | As an **Operations Manager**, I want one screen with requests, jobs, workload, SLA and cost, so that I spot problems without running reports. | FR-DASH-001 to FR-DASH-009 |
| US-DASH-002 | As an **Operations Manager**, I want to filter by date range, property, priority and status, so that I can review one building or period.     | FR-DASH-010                |
| US-DASH-003 | As an **Operations Manager**, I want to click a figure and see the records behind it, so that I can act on them straight away.                | FR-DASH-001 to FR-DASH-007 |

## Detailed requirements

::: tip New KPIs
KPI-011 and KPI-012 are new in this specification. The BRD lists KPI-001 to KPI-010, so the two new KPIs must be confirmed in the BRD review.
:::

| ID          | Requirement                                                                                                                                                       | KPI     | Priority |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | -------- |
| FR-DASH-001 | The dashboard shall display the total number of maintenance requests received in the selected period.                                                             | KPI-001 | High     |
| FR-DASH-002 | The dashboard shall display the number of open maintenance requests: not Closed, Rejected or Cancelled.                                                           | KPI-002 | High     |
| FR-DASH-003 | The dashboard shall display the number of open maintenance requests with priority Critical.                                                                       | KPI-011 | High     |
| FR-DASH-004 | The dashboard shall display the number of pending work orders: status New, Scheduled or Assigned, meaning the work has not started (OQ-DASH-001).                 | KPI-012 | High     |
| FR-DASH-005 | The dashboard shall display the number of completed work orders: Closed (verified) in the selected period. Cancelled work orders are never counted (OQ-DASH-002). | KPI-003 | High     |
| FR-DASH-006 | The dashboard shall display the number of overdue work orders.                                                                                                    | KPI-010 | High     |
| FR-DASH-007 | The dashboard shall display technician workload: open work orders per active technician.                                                                          | KPI-007 | High     |
| FR-DASH-008 | The dashboard shall display SLA compliance for the selected period.                                                                                               | KPI-004 | High     |
| FR-DASH-009 | The dashboard shall display maintenance expenses per month for the last 12 months.                                                                                | KPI-008 | Medium   |
| FR-DASH-010 | Authorized users shall filter the dashboard by date range, property, priority and status. Each filter changes only the components whose data has that field.      | —       | High     |
| FR-DASH-011 | The dashboard shall list the 10 most recently received maintenance requests.                                                                                      | —       | Medium   |
| FR-DASH-012 | A component with no matching data shall show an empty-state message instead of an empty chart. Number cards show 0.                                               | —       | Medium   |

FR-DASH-011 (the activity section) and FR-DASH-012 (empty states) come from the screen layout and acceptance criteria of the FRD, which had no requirement ID for them.

## User journey

### UJ-DASH-001 — Morning review

| Step | Actor       | Action                                  | System response                                                                         |
| ---- | ----------- | --------------------------------------- | --------------------------------------------------------------------------------------- |
| 1    | Ops Manager | Opens the FieldOps 360 app              | Shows the Operations dashboard on the home page                                         |
| 2    | Ops Manager | Reads the number cards                  | Shows total, open and critical requests, and pending, completed and overdue work orders |
| 3    | Ops Manager | Sets **Date range** to This week        | Refreshes the components that use a date (FR-DASH-010)                                  |
| 4    | Ops Manager | Sets **Property** to Al Noor Tower A    | Shows only that property's requests, work orders and cost                               |
| 5    | Ops Manager | Clicks the **Overdue work orders** card | Opens the overdue work orders report with the same filters                              |
| 6    | Ops Manager | Opens a work order from the report      | Shows the work order page                                                               |

### UJ-DASH-002 — Follow up on critical requests

| Step | Actor       | Action                                | System response                                          |
| ---- | ----------- | ------------------------------------- | -------------------------------------------------------- |
| 1    | Ops Manager | Clicks the **Critical requests** card | Opens the list of open Critical requests                 |
| 2    | Ops Manager | Opens a request                       | Shows the request with its SLA deadlines and work orders |

## Screen layout

| Section   | Content                                                                                      | Requirements               |
| --------- | -------------------------------------------------------------------------------------------- | -------------------------- |
| Header    | Application name and the user's profile (standard Salesforce header)                         | —                          |
| Filters   | Date range, property, priority, status                                                       | FR-DASH-010                |
| Numbers   | Total requests, open requests, critical requests, pending, completed and overdue work orders | FR-DASH-001 to FR-DASH-006 |
| Analytics | Work orders by status, requests by priority, SLA compliance                                  | FR-DASH-002, FR-DASH-008   |
| Workload  | Open work orders per technician                                                              | FR-DASH-007                |
| Cost      | Maintenance cost per month                                                                   | FR-DASH-009                |
| Activity  | Latest maintenance requests                                                                  | FR-DASH-011                |

```text
┌ FieldOps 360 · Operations dashboard ───────────────────────────────────── [profile] ┐
│ Date range [This month ▾]  Property [All ▾]  Priority [All ▾]  Status [All ▾]        │
├─────────────┬─────────────┬─────────────┬─────────────┬─────────────┬───────────────┤
│ Total       │ Open        │ Critical    │ Pending     │ Completed   │ Overdue       │
│ requests    │ requests    │ requests    │ work orders │ work orders │ work orders   │
│    128      │     34      │      3      │     21      │     96      │      5        │
├─────────────┴─────────────┴──────┬──────┴─────────────┴─────────────┴───────────────┤
│ Work orders by status (donut)    │ Requests by priority (bar)                        │
├──────────────────────────────────┼───────────────────────────────────────────────────┤
│ Technician workload (bar)        │ SLA compliance (gauge)                            │
├──────────────────────────────────┴───────────────────────────────────────────────────┤
│ Maintenance cost per month, last 12 months (line)                                    │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ Latest maintenance requests: number · property · priority · status · received at     │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

The figures above are examples. The reference design supplied with the FRD (a third-party product screenshot) sets the layout style only: number cards across the top, then charts in two columns. Its own metrics are not requirements.

## Buttons and actions

| Button or action                  | Where                     | Who                             | What it does                                                                                           | Rules                    |
| --------------------------------- | ------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------ |
| Click **Total requests**          | Number card               | Everyone who sees the dashboard | Opens the requests report, filtered the same way as the dashboard                                      | BR-DASH-005              |
| Click **Critical requests**       | Number card               | Same                            | Opens the open Critical requests report                                                                | BR-DASH-005              |
| Click **Overdue work orders**     | Number card               | Same                            | Opens the overdue work orders report                                                                   | BR-DASH-005              |
| Click any other card or chart     | Card or chart             | Same                            | Opens the report behind it, filtered to the part clicked                                               | BR-DASH-005              |
| Click a technician                | Technician workload chart | Same                            | Opens that technician's open work orders; the technician's name there opens their record (OQ-DASH-004) | BR-DASH-005              |
| Select **Date range**             | Filter bar                | Same                            | Refreshes the components that use a date                                                               | FR-DASH-010              |
| Select **Property**               | Filter bar                | Same                            | Shows only that property's figures                                                                     | FR-DASH-010              |
| Select **Priority** or **Status** | Filter bar                | Same                            | Narrows the components that have that field                                                            | FR-DASH-010, OQ-DASH-005 |
| Refresh                           | Dashboard header          | Same                            | Reloads all figures                                                                                    | —                        |

## Business rules

| ID          | Rule                                                                                                                                                        |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BR-DASH-001 | Every figure counts only records the viewer can access. The dashboard runs as the logged-in viewer, never as a fixed user (FR-REP-006.1).                   |
| BR-DASH-002 | A technician's dashboard shows only work orders where they are the lead technician. It never shows other technicians' assignments.                          |
| BR-DASH-003 | Cancelled work orders are never counted as completed.                                                                                                       |
| BR-DASH-004 | SLA compliance counts only eligible requests: those with an SLA policy that finished in the period. Rejected and Cancelled requests are excluded (KPI-004). |
| BR-DASH-005 | Filters and click-through reports can only narrow the data. They never show records the viewer cannot otherwise access.                                     |

## Validations and messages

| ID          | Situation                           | Message                                                                                                    |
| ----------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| VR-DASH-001 | A chart or list has no data to show | No records match the selected filters.                                                                     |
| VR-DASH-002 | A component's data cannot be loaded | This chart couldn't be loaded. Refresh the dashboard, or contact your administrator if it keeps happening. |

## Notifications

None specific to this module.

## Acceptance criteria

| ID          | Given                                               | When                                                    | Then                                                                                     |
| ----------- | --------------------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| AC-DASH-001 | An Operations Manager                               | They open the FieldOps 360 app                          | The Operations dashboard loads with every component                                      |
| AC-DASH-002 | 12 open requests, 3 of them Critical                | The Operations Manager opens the dashboard              | Open requests shows 12 and Critical requests shows 3, the same as the open requests list |
| AC-DASH-003 | Requests at two properties                          | The manager sets Property to one of them                | Request, work order and cost components show only that property                          |
| AC-DASH-004 | In the period: 2 Closed and 1 Cancelled work order  | The manager opens the dashboard                         | Completed work orders shows 2                                                            |
| AC-DASH-005 | Technician A has 2 open jobs and Technician B has 3 | Technician A opens Technician home                      | A sees 2 jobs and none of B's                                                            |
| AC-DASH-006 | A request the viewer has no access to               | They open the dashboard and click through to the report | That request is not counted on the dashboard or listed in the report                     |
| AC-DASH-007 | A date range with no requests                       | The manager selects it                                  | Number cards show 0 and charts show "No records match the selected filters."             |

## Open questions

| ID          | Question                                                                                                                                                                                                                                        |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OQ-DASH-001 | Which statuses count as **pending** work orders? Proposed: New, Scheduled and Assigned (work not started).                                                                                                                                      |
| OQ-DASH-002 | Does **completed** mean Closed (verified by a coordinator, as KPI-003 and the BRD say), or also Completed (finished by the technician, not yet verified)? Proposed: Closed only.                                                                |
| OQ-DASH-003 | Salesforce limits how many dashboards per org can run as the logged-in viewer (dynamic dashboards), by edition. Which edition will the client use? Proposed: Operations dashboard, Coordinator workboard and Technician home run as the viewer. |
| OQ-DASH-004 | Standard dashboards open a report when a chart is clicked, so opening a technician's record takes two clicks. Is that acceptable, or is a custom component needed for one click?                                                                |
| OQ-DASH-005 | The **Status** filter: request status or work order status? They are different lists. Proposed: work order status, because the status components are about work orders.                                                                         |

## Build order

The dashboard is Module 01, but its data comes from later modules. It is built in steps, so it is never shown with empty components:

| Step | Built with                  | Components added                                                                                                    |
| ---- | --------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1    | Maintenance requests        | Total, open and critical requests; requests by priority; latest requests; Date range, Property and Priority filters |
| 2    | Work orders and technicians | Pending, completed and overdue work orders; work orders by status; technician workload; Status filter               |
| 3    | SLA management              | SLA compliance                                                                                                      |
| 4    | Vendors and expenses        | Maintenance cost per month                                                                                          |
