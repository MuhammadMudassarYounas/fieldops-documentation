# Requirement ID conventions

Every item in this documentation has a stable ID. IDs are never reused or renumbered. A retired item keeps its ID and is marked **Withdrawn**.

| Prefix         | Meaning                      | Example        |
| -------------- | ---------------------------- | -------------- |
| `BP-`          | Business problem             | `BP-001`       |
| `BO-`          | Business objective           | `BO-003`       |
| `ST-`          | Stakeholder                  | `ST-004`       |
| `UR-`          | User role                    | `UR-004`       |
| `SC-`          | Scope item                   | `SC-005`       |
| `BP-PR-`       | Business process             | `BP-PR-001`    |
| `BR-<area>-`   | Business rule                | `BR-PR-005`    |
| `FR-<module>-` | Functional requirement       | `FR-REQ-002`   |
| `FR-…-nnn.n`   | Detailed requirement (FRS)   | `FR-REQ-002.1` |
| `US-<module>-` | User story                   | `US-REQ-001`   |
| `PC-<module>-` | Precondition                 | `PC-REQ-001`   |
| `UJ-<module>-` | User journey                 | `UJ-REQ-001`   |
| `VR-<module>-` | Validation rule              | `VR-REQ-004`   |
| `NT-<module>-` | Notification                 | `NT-REQ-001`   |
| `AC-<module>-` | Acceptance criterion         | `AC-REQ-002`   |
| `OQ-<module>-` | Open question                | `OQ-REQ-001`   |
| `SP-`          | Security principle           | `SP-004`       |
| `SR-`          | Sharing rule                 | `SR-001`       |
| `AS-`          | Automated sharing action     | `AS-003`       |
| `ADR-`         | Architecture decision record | `ADR-001`      |
| `NFR-`         | Non-functional requirement   | `NFR-004`      |
| `KPI-`         | Key performance indicator    | `KPI-004`      |
| `TC-<module>-` | Test case                    | `TC-REQ-002`   |
| `MOD-`         | Module (FRD module number)   | `MOD-001`      |

## Module codes

| Code   | Module                         |
| ------ | ------------------------------ |
| `CUS`  | Customer Management            |
| `PRO`  | Property Management            |
| `AST`  | Asset Management               |
| `REQ`  | Maintenance Request Management |
| `WO`   | Work Order Management          |
| `TEC`  | Technician Management          |
| `PM`   | Preventive Maintenance         |
| `SLA`  | SLA Management                 |
| `VEN`  | Vendor Management              |
| `EXP`  | Expense Management             |
| `REP`  | Reporting and Dashboards       |
| `DASH` | Operations Dashboard (MOD-001) |
| `GEN`  | General system behaviour       |
| `SEC`  | Security and access            |

## Traceability chain

Each functional requirement is traced through this chain:

```text
FR-xxx-nnn → FR-xxx-nnn.n → Object / Field → Permission → Flow / Apex → Test case TC-xxx-nnn → Acceptance result
```

Pull requests in the [Salesforce repository](https://github.com/MuhammadMudassarYounas/fieldops-salesforce) must list the requirement IDs they implement.
