# Operations dashboard — report design

| Document information | Details                                                                        |
| -------------------- | ------------------------------------------------------------------------------ |
| Specifies            | [Operations dashboard, MOD-001](/functional-requirements/operations-dashboard) |
| Status               | Draft for review                                                               |

The report behind every dashboard component. Object and field names are defined in [05 Data Architecture](/data-architecture/).

## Components

| #   | Component             | Chart       | Source report                    | Records                                                                     | Measure                            | Grouping                                        | Requirement              |
| --- | --------------------- | ----------- | -------------------------------- | --------------------------------------------------------------------------- | ---------------------------------- | ----------------------------------------------- | ------------------------ |
| 1   | Total requests        | Number card | FO360 Requests received          | Maintenance requests, Received at in the date range                         | Count                              | —                                               | FR-DASH-001              |
| 2   | Open requests         | Number card | FO360 Open requests              | Requests not Closed, Rejected or Cancelled                                  | Count                              | —                                               | FR-DASH-002              |
| 3   | Critical requests     | Number card | FO360 Open critical requests     | Open requests, Priority = Critical                                          | Count                              | —                                               | FR-DASH-003              |
| 4   | Pending work orders   | Number card | FO360 Pending work orders        | Work orders with status New, Scheduled or Assigned                          | Count                              | —                                               | FR-DASH-004              |
| 5   | Completed work orders | Number card | FO360 Work orders closed         | Work orders with status Closed, Verified at in the date range               | Count                              | —                                               | FR-DASH-005              |
| 6   | Overdue work orders   | Number card | FO360 Overdue work orders        | Open work orders past their request's Resolution due, or past Scheduled end | Count                              | —                                               | FR-DASH-006              |
| 7   | Work orders by status | Donut       | FO360 Work orders by status      | Open work orders, plus those closed in the date range                       | Count                              | Status                                          | FR-DASH-004, FR-DASH-005 |
| 8   | Requests by priority  | Bar         | FO360 Requests by priority       | Requests received in the date range                                         | Count                              | Priority                                        | FR-DASH-001              |
| 9   | Technician workload   | Bar         | FO360 Technician workload        | Open work orders with a lead technician                                     | Count                              | Lead technician                                 | FR-DASH-007              |
| 10  | SLA compliance        | Gauge       | FO360 SLA compliance             | Requests with an SLA policy that finished in the date range                 | % that met both targets            | —                                               | FR-DASH-008              |
| 11  | Maintenance cost      | Line        | FO360 Approved expenses by month | Approved expenses, last 12 months                                           | Sum of amount, in company currency | Month of expense date                           | FR-DASH-009              |
| 12  | Latest requests       | Table       | FO360 Latest requests            | The 10 most recently received requests                                      | —                                  | Number, property, priority, status, received at | FR-DASH-011              |

**SLA gauge colours:** the red, amber and green bands are set when the client agrees its compliance target (see NFR-002 and the SLA open questions).

## Which filter changes which component

| Component             |          Date range          | Property | Priority | Status (work order, OQ-DASH-005) |
| --------------------- | :--------------------------: | :------: | :------: | :------------------------------: |
| Total requests        |         Received at          |    ✓     |    ✓     |                —                 |
| Open requests         |        — (always now)        |    ✓     |    ✓     |                —                 |
| Critical requests     |        — (always now)        |    ✓     |    —     |                —                 |
| Pending work orders   |        — (always now)        |    ✓     |    ✓     |                —                 |
| Completed work orders |         Verified at          |    ✓     |    ✓     |                —                 |
| Overdue work orders   |        — (always now)        |    ✓     |    ✓     |                —                 |
| Work orders by status | Verified at, for closed ones |    ✓     |    ✓     |                ✓                 |
| Requests by priority  |         Received at          |    ✓     |    ✓     |                —                 |
| Technician workload   |        — (always now)        |    ✓     |    ✓     |                ✓                 |
| SLA compliance        |      Finished in period      |    ✓     |    ✓     |                —                 |
| Maintenance cost      |         Expense date         |    ✓     |    —     |                —                 |
| Latest requests       |         Received at          |    ✓     |    ✓     |                —                 |

Counts marked "always now" describe the current state, so a date range does not apply to them.

## Check in the org before building

These Salesforce limits must be confirmed in the client's org edition before the dashboard is built (BRD risk: licence limitations):

| Item                                             | Why it matters                                                      | Fallback if not available                                              |
| ------------------------------------------------ | ------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Number of dashboard filters allowed              | Four filters are required (FR-DASH-010)                             | Combine priority and status into one filter, or use a custom component |
| Date filters on dashboards                       | The date range filter must use a different date field per component | A custom period selector component                                     |
| Number of dynamic dashboards (run as the viewer) | Required for record access (BR-DASH-001, OQ-DASH-003)               | Separate dashboards per role, run as a user with that role's access    |
| Dashboards on the app home page                  | The dashboard opens first (UJ-DASH-001)                             | A Dashboards tab in the app                                            |
