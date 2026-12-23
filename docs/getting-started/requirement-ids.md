# Requirement ID conventions

Every item in this documentation has a stable ID. IDs are never reused or renumbered. A retired item keeps its ID and is marked **Withdrawn**.

| Prefix         | Meaning                    | Example      |
| -------------- | -------------------------- | ------------ |
| `BP-`          | Business problem           | `BP-001`     |
| `BO-`          | Business objective         | `BO-003`     |
| `ST-`          | Stakeholder                | `ST-004`     |
| `UR-`          | User role                  | `UR-004`     |
| `SC-`          | Scope item                 | `SC-005`     |
| `BP-PR-`       | Business process           | `BP-PR-001`  |
| `BR-<area>-`   | Business rule              | `BR-PR-005`  |
| `FR-<module>-` | Functional requirement     | `FR-REQ-002` |
| `NFR-`         | Non-functional requirement | `NFR-004`    |
| `KPI-`         | Key performance indicator  | `KPI-004`    |
| `TC-<module>-` | Test case                  | `TC-REQ-002` |

## Module codes

| Code  | Module                         |
| ----- | ------------------------------ |
| `CUS` | Customer Management            |
| `PRO` | Property Management            |
| `AST` | Asset Management               |
| `REQ` | Maintenance Request Management |
| `WO`  | Work Order Management          |
| `TEC` | Technician Management          |
| `PM`  | Preventive Maintenance         |
| `SLA` | SLA Management                 |
| `VEN` | Vendor Management              |
| `EXP` | Expense Management             |
| `REP` | Reporting and Dashboards       |

## Traceability chain

Each functional requirement is traced through this chain:

```text
FR-xxx-nnn → Object / Field → Permission → Flow / Apex → Test case TC-xxx-nnn → Acceptance result
```

Pull requests in the [Salesforce repository](https://github.com/MuhammadMudassarYounas/fieldops-salesforce) must list the requirement IDs they implement.
