# Business Requirements Document

FieldOps 360 — Intelligent Field Service & Facility Maintenance Management Platform.

| Document information | Details                         |
| -------------------- | ------------------------------- |
| Document ID          | FO360-BRD-001                   |
| Version              | 1.0                             |
| Status               | Draft for review                |
| Document owner       | FieldOps 360 Project Team       |
| Product type         | Salesforce Business Application |
| Primary market       | GCC, USA and Europe             |
| Primary language     | English                         |
| Intended audience    | Business & Technical            |
| Approval             | Pending stakeholder review      |

::: warning Proposed specification
This BRD is a proposed product specification. It must be validated against actual customer discovery before it is presented as an approved client requirement.
:::

## 1. Executive summary

### 1.1 Project overview

FieldOps 360 is a Salesforce-based field service and facility maintenance management platform. It helps organizations manage their maintenance operations through one centralized business application.

The platform will allow organizations to manage:

- Customers and their contacts.
- Commercial and residential properties.
- Equipment and assets.
- Maintenance requests.
- Maintenance work orders.
- Field technicians.
- Service assignments.
- Preventive maintenance.
- Service-level agreements.
- Vendors and maintenance expenses.
- Operational reports and dashboards.

The application will give administrators, operations managers, service coordinators, technicians and customers different experiences, according to their responsibilities and access permissions.

### 1.2 Business vision

Provide a centralized platform through which facility management companies can monitor and manage their complete maintenance lifecycle, from the initial customer complaint to final job completion and customer confirmation.

### 1.3 Proposed solution

The application will use Salesforce as its primary platform.

| Technology                | Business purpose              |
| ------------------------- | ----------------------------- |
| Salesforce CRM Platform   | Central business platform     |
| Custom Salesforce Objects | Store operational information |
| Apex                      | Complex business logic        |
| Lightning Web Components  | Custom user interfaces        |
| Salesforce Flows          | Business process automation   |
| Salesforce Reports        | Operational reporting         |
| Salesforce Dashboards     | Management visibility         |
| Salesforce REST API       | External integrations         |
| GitHub                    | Source control                |
| Salesforce CLI            | Deployment management         |
| GitHub Actions            | CI/CD automation              |

The final implementation is subject to org licensing, available features and technical validation.

## 2. Business background and problem statement

### 2.1 Existing business situation

Many facility management companies manage their daily maintenance activities through a combination of:

- Telephone calls.
- WhatsApp messages.
- Emails.
- Excel spreadsheets.
- Manual job assignments.
- Separate accounting records.
- Paper-based inspection reports.

These disconnected processes create operational difficulties.

### 2.2 Identified business problems

| ID     | Business problem                                            | Business impact               |
| ------ | ----------------------------------------------------------- | ----------------------------- |
| BP-001 | Maintenance requests are received through multiple channels | Requests can be lost          |
| BP-002 | No centralized work-order management                        | Poor job visibility           |
| BP-003 | Technician assignments are handled manually                 | Inefficient scheduling        |
| BP-004 | Equipment history is not centralized                        | Repeated maintenance problems |
| BP-005 | SLA deadlines are tracked manually                          | Increased breach risk         |
| BP-006 | Preventive maintenance is inconsistent                      | Unexpected equipment failures |
| BP-007 | Maintenance expenses are difficult to track                 | Poor cost visibility          |
| BP-008 | Customers receive limited progress updates                  | Poor customer experience      |
| BP-009 | Management lacks consolidated reporting                     | Slow decision-making          |
| BP-010 | Employee access is not properly controlled                  | Data security risks           |

### 2.3 Business problem statement

Facility management organizations need a centralized system to coordinate maintenance requests, technicians, equipment, work orders and customer communication.

Without an integrated solution, maintenance activities are difficult to track, operational accountability decreases, and management lacks accurate information for decision-making.

FieldOps 360 addresses these challenges with a centralized Salesforce-based maintenance management platform.

## 3. Business objectives

Each objective is measurable.

| ID     | Objective                        | Measurement                                      |
| ------ | -------------------------------- | ------------------------------------------------ |
| BO-001 | Centralize maintenance requests  | All in-scope requests have a system record       |
| BO-002 | Improve job assignment           | Time from approval to assignment is tracked      |
| BO-003 | Improve SLA monitoring           | Response and resolution compliance is calculated |
| BO-004 | Improve asset visibility         | Asset service history is maintained              |
| BO-005 | Reduce missed maintenance        | Scheduled versus completed jobs are tracked      |
| BO-006 | Improve operational transparency | Role-appropriate dashboards are provided         |
| BO-007 | Improve cost visibility          | Job expenses are recorded and reported           |
| BO-008 | Improve customer communication   | Customer notifications are tracked               |

Numerical performance targets will be set during client discovery, against a measured baseline, rather than invented in advance.

## 4. Stakeholder identification

A stakeholder is any person or group that influences the system or is affected by it.

| Stakeholder ID | Stakeholder              | Responsibility                     |
| -------------- | ------------------------ | ---------------------------------- |
| ST-001         | Business Owner           | Defines business objectives        |
| ST-002         | Project Sponsor          | Approves budget and scope          |
| ST-003         | Operations Manager       | Manages daily operations           |
| ST-004         | Service Coordinator      | Processes requests and assignments |
| ST-005         | Field Technician         | Performs maintenance               |
| ST-006         | Customer                 | Requests and monitors maintenance  |
| ST-007         | Vendor                   | Provides external services         |
| ST-008         | Finance Manager          | Reviews operational expenses       |
| ST-009         | Salesforce Administrator | Configures the platform            |
| ST-010         | Salesforce Developer     | Implements custom functionality    |
| ST-011         | QA Engineer              | Tests the application              |
| ST-012         | DevOps Engineer          | Manages deployments                |

### 4.1 Stakeholder responsibilities and approvals

| Activity                 | Responsible          | Approver                 |
| ------------------------ | -------------------- | ------------------------ |
| Business requirements    | Business Analyst     | Project Sponsor          |
| Architecture             | Salesforce Architect | Project Sponsor          |
| Object configuration     | Salesforce Admin     | Technical Lead           |
| Apex and LWC development | Salesforce Developer | Technical Lead           |
| Testing                  | QA Engineer          | Project Manager          |
| UAT                      | Business Users       | Business Owner           |
| Production deployment    | DevOps / Admin       | Authorized Release Owner |

## 5. User roles and business responsibilities

A user's **role** determines their business responsibilities. Their **Salesforce permissions** determine what they can access and do.

### 5.1 Primary user roles

| Role ID | User role            | Main responsibilities                 |
| ------- | -------------------- | ------------------------------------- |
| UR-001  | System Administrator | Platform and configuration management |
| UR-002  | Operations Manager   | Operational monitoring and approvals  |
| UR-003  | Service Coordinator  | Request and work-order management     |
| UR-004  | Field Technician     | Assigned maintenance jobs             |
| UR-005  | Customer             | Maintenance request submission        |
| UR-006  | Vendor Manager       | Vendor coordination                   |
| UR-007  | Finance Manager      | Expense and cost review               |

### 5.2 User access principles

- Users receive only the access their responsibilities require.
- Technicians access their assigned work orders, not all company records.
- Coordinators manage operational records within their authorized scope.
- Managers have broader operational visibility.
- Customers access only their own organization's authorized information.
- Administrators have appropriate administrative privileges.

The detailed Salesforce permission model is defined in [04 User Roles & Permissions](/permissions/).

## 6. Business scope

Defining scope protects the project from unplanned additions during development.

### 6.1 In-scope functionality

The first release includes:

| ID     | Functional area        | Included functionality             |
| ------ | ---------------------- | ---------------------------------- |
| SC-001 | Customer Management    | Customer and contact records       |
| SC-002 | Property Management    | Building and location management   |
| SC-003 | Asset Management       | Equipment registration and history |
| SC-004 | Request Management     | Request submission and tracking    |
| SC-005 | Work Order Management  | Job creation and lifecycle         |
| SC-006 | Technician Management  | Technician profiles and skills     |
| SC-007 | Assignment Management  | Technician assignment              |
| SC-008 | Preventive Maintenance | Maintenance schedules              |
| SC-009 | SLA Management         | Response and resolution monitoring |
| SC-010 | Vendor Management      | External service provider records  |
| SC-011 | Expense Management     | Maintenance cost tracking          |
| SC-012 | Reports and Dashboards | Operational analytics              |
| SC-013 | Security               | Role-based record and field access |
| SC-014 | DevOps                 | Source control and deployment      |

### 6.2 Out of scope for the first release

These features are intentionally excluded from the initial scope:

- Full accounting and financial management.
- Complete payroll management.
- Advanced AI technician routing.
- Native offline mobile synchronization.
- Full inventory and warehouse management.
- Automated payment processing.
- Advanced IoT equipment monitoring.
- Full recreation of Salesforce Field Service functionality.

These can be considered in future releases after business validation.

## 7. Business process requirements

This section describes how the business operates. These processes are the initial business baseline.

### 7.1 Process 1 — Customer maintenance request

| Attribute      | Value                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------- |
| Process ID     | BP-PR-001                                                                                    |
| Business owner | Service Coordinator                                                                          |
| Objective      | Allow customers to report maintenance problems, and enable the organization to process them. |

#### Preconditions

- The customer exists in the system.
- The customer has an authorized contact.
- The property exists and is associated with the customer.

#### Business process

```mermaid
flowchart TD
    A[Customer reports an issue] --> B[System receives request]
    B --> C[Validate customer and property]
    C --> D{Information valid?}
    D -->|No| E[Request correction]
    E --> B
    D -->|Yes| F[Create maintenance request]
    F --> G[Determine priority]
    G --> H[Notify service coordinator]
    H --> I[Coordinator reviews request]
    I --> J{Approve request?}
    J -->|No| K[Reject with reason]
    J -->|Yes| L[Create work order]
    L --> M[Continue to assignment process]
```

#### Business rules

| Rule ID   | Rule                                                   |
| --------- | ------------------------------------------------------ |
| BR-PR-001 | Every request must have a unique reference number.     |
| BR-PR-002 | A request must be associated with a valid property.    |
| BR-PR-003 | The customer must be authorized to submit the request. |
| BR-PR-004 | A request must have a category and priority.           |
| BR-PR-005 | Rejected requests must contain a rejection reason.     |
| BR-PR-006 | Approved requests can generate work orders.            |
| BR-PR-007 | Request status changes must be auditable.              |

**Expected result:** a valid maintenance request is created and made available to the authorized operations team.

### 7.2 Process 2 — Work-order management

| Attribute  | Value                                                                  |
| ---------- | ---------------------------------------------------------------------- |
| Process ID | BP-PR-002                                                              |
| Objective  | Organize the maintenance work required to resolve an approved request. |

#### Business process

1. The coordinator reviews the approved request.
2. The coordinator creates a work order.
3. The coordinator defines the work type and instructions.
4. The coordinator defines the schedule.
5. A technician is assigned.
6. The technician accepts the assignment.
7. The technician performs the job.
8. The technician records completion notes.
9. The coordinator verifies completion.
10. The work order is closed.

#### Business rules

- Work orders must have unique identifiers.
- A work order must have a valid source request or an approved preventive-maintenance source.
- An inactive technician cannot be assigned.
- Conflicting assignments must be checked.
- A completed work order must contain completion information.
- Only authorized users can verify and close work orders.

### 7.3 Process 3 — Technician assignment

| Attribute  | Value                                               |
| ---------- | --------------------------------------------------- |
| Process ID | BP-PR-003                                           |
| Objective  | Assign appropriate technicians to maintenance jobs. |

The system must consider:

- Technician active status.
- Required technical skills.
- Technician availability.
- Service region.
- Existing assignments.
- Scheduled working hours.

**Expected result:** a suitable technician is assigned and notified.

### 7.4 Process 4 — Preventive maintenance

| Attribute  | Value                                                                              |
| ---------- | ---------------------------------------------------------------------------------- |
| Process ID | BP-PR-004                                                                          |
| Objective  | Schedule recurring maintenance activities to reduce unexpected equipment failures. |

#### Business process

1. The manager registers an asset.
2. The manager defines a maintenance plan.
3. The manager defines the maintenance frequency.
4. The system identifies upcoming maintenance.
5. The system generates the required work order.
6. The technician completes the inspection.
7. Maintenance results are recorded.
8. The next maintenance date is calculated.

### 7.5 Process 5 — SLA management

| Attribute  | Value                                                |
| ---------- | ---------------------------------------------------- |
| Process ID | BP-PR-005                                            |
| Objective  | Monitor service response and resolution commitments. |

The system must:

- Identify the applicable SLA policy.
- Calculate the response deadline.
- Calculate the resolution deadline.
- Track actual response time.
- Track actual resolution time.
- Identify approaching deadlines.
- Record SLA breaches.
- Generate SLA performance reports.

The final SLA calculation must respect the client's definition of business hours, holidays, working days and paused statuses.

## 8. Business functional requirements

These formal requirements are used to verify the delivered system.

### 8.1 Customer management

| Requirement ID | Requirement                                                             | Priority |
| -------------- | ----------------------------------------------------------------------- | -------- |
| FR-CUS-001     | The system shall allow authorized users to create customer accounts.    | High     |
| FR-CUS-002     | The system shall allow users to manage customer contacts.               | High     |
| FR-CUS-003     | The system shall associate properties with customer accounts.           | High     |
| FR-CUS-004     | The system shall display customer maintenance history.                  | Medium   |
| FR-CUS-005     | The system shall allow authorized users to update customer information. | High     |

### 8.2 Property management

| Requirement ID | Requirement                                                       | Priority |
| -------------- | ----------------------------------------------------------------- | -------- |
| FR-PRO-001     | The system shall allow users to register properties.              | High     |
| FR-PRO-002     | The system shall associate properties with customer accounts.     | High     |
| FR-PRO-003     | The system shall store property location information.             | High     |
| FR-PRO-004     | The system shall support multiple service locations per property. | High     |
| FR-PRO-005     | The system shall display property maintenance history.            | Medium   |

### 8.3 Asset management

| Requirement ID | Requirement                                                             | Priority |
| -------------- | ----------------------------------------------------------------------- | -------- |
| FR-AST-001     | The system shall allow authorized users to register equipment.          | High     |
| FR-AST-002     | Each asset shall have a unique identifier.                              | High     |
| FR-AST-003     | The system shall associate assets with properties.                      | High     |
| FR-AST-004     | The system shall store equipment installation and warranty information. | Medium   |
| FR-AST-005     | The system shall maintain asset service history.                        | High     |

### 8.4 Maintenance request management

| Requirement ID | Requirement                                                           | Priority |
| -------------- | --------------------------------------------------------------------- | -------- |
| FR-REQ-001     | Users shall be able to create maintenance requests.                   | High     |
| FR-REQ-002     | Requests shall receive unique reference numbers.                      | High     |
| FR-REQ-003     | Users shall select maintenance categories.                            | High     |
| FR-REQ-004     | Users shall assign request priorities according to their permissions. | High     |
| FR-REQ-005     | Users shall attach supporting documents and photographs.              | Medium   |
| FR-REQ-006     | Coordinators shall approve or reject requests.                        | High     |
| FR-REQ-007     | Rejection reasons shall be recorded.                                  | High     |
| FR-REQ-008     | Authorized users shall view request history.                          | High     |

### 8.5 Work order management

| Requirement ID | Requirement                                      | Priority |
| -------------- | ------------------------------------------------ | -------- |
| FR-WO-001      | Coordinators shall create work orders.           | High     |
| FR-WO-002      | Work orders shall have unique identifiers.       | High     |
| FR-WO-003      | Users shall schedule maintenance jobs.           | High     |
| FR-WO-004      | Coordinators shall assign technicians.           | High     |
| FR-WO-005      | Technicians shall update assigned job statuses.  | High     |
| FR-WO-006      | Technicians shall record job completion details. | High     |
| FR-WO-007      | Users shall record estimated and actual costs.   | Medium   |
| FR-WO-008      | Authorized users shall verify completed jobs.    | High     |

### 8.6 Technician management

| Requirement ID | Requirement                                        | Priority |
| -------------- | -------------------------------------------------- | -------- |
| FR-TEC-001     | Administrators shall register technicians.         | High     |
| FR-TEC-002     | The system shall maintain technician skills.       | High     |
| FR-TEC-003     | The system shall maintain technician availability. | High     |
| FR-TEC-004     | Coordinators shall view technician assignments.    | High     |
| FR-TEC-005     | Technicians shall view their assigned jobs.        | High     |

### 8.7 Preventive maintenance

| Requirement ID | Requirement                                      | Priority |
| -------------- | ------------------------------------------------ | -------- |
| FR-PM-001      | Authorized users shall create maintenance plans. | High     |
| FR-PM-002      | Users shall define maintenance frequency.        | High     |
| FR-PM-003      | The system shall identify upcoming maintenance.  | High     |
| FR-PM-004      | The system shall generate scheduled work orders. | High     |
| FR-PM-005      | The system shall record maintenance inspections. | Medium   |

### 8.8 SLA management

| Requirement ID | Requirement                                      | Priority |
| -------------- | ------------------------------------------------ | -------- |
| FR-SLA-001     | Administrators shall configure SLA policies.     | High     |
| FR-SLA-002     | The system shall calculate response deadlines.   | High     |
| FR-SLA-003     | The system shall calculate resolution deadlines. | High     |
| FR-SLA-004     | The system shall identify approaching deadlines. | High     |
| FR-SLA-005     | The system shall record SLA breaches.            | High     |
| FR-SLA-006     | Managers shall view SLA performance reports.     | High     |

### 8.9 Vendor and expense management

| Requirement ID | Requirement                                          | Priority |
| -------------- | ---------------------------------------------------- | -------- |
| FR-VEN-001     | Authorized users shall register vendors.             | Medium   |
| FR-VEN-002     | Vendors shall be associated with service categories. | Medium   |
| FR-EXP-001     | Authorized users shall record maintenance expenses.  | Medium   |
| FR-EXP-002     | Expenses shall be associated with work orders.       | High     |
| FR-EXP-003     | Managers shall review maintenance expenses.          | Medium   |

### 8.10 Reporting and dashboards

| Requirement ID | Requirement                                        | Priority |
| -------------- | -------------------------------------------------- | -------- |
| FR-REP-001     | Managers shall view maintenance request summaries. | High     |
| FR-REP-002     | Managers shall view work-order performance.        | High     |
| FR-REP-003     | Managers shall view SLA compliance.                | High     |
| FR-REP-004     | Managers shall view technician workload.           | High     |
| FR-REP-005     | Authorized users shall view maintenance expenses.  | Medium   |

## 9. Non-functional requirements

Functional requirements define what the application does. Non-functional requirements define how well it must operate.

| ID      | Category        | Requirement                                                                                    |
| ------- | --------------- | ---------------------------------------------------------------------------------------------- |
| NFR-001 | Security        | Sensitive records must only be accessible to authorized users.                                 |
| NFR-002 | Performance     | User interfaces must respond within agreed performance targets.                                |
| NFR-003 | Reliability     | Failed integrations must be logged and recoverable.                                            |
| NFR-004 | Scalability     | Apex must support bulk processing within Salesforce governor limits.                           |
| NFR-005 | Maintainability | Code must be modular and documented.                                                           |
| NFR-006 | Accessibility   | Interfaces should follow applicable accessibility standards.                                   |
| NFR-007 | Localization    | The application should support international date, time and currency presentation.             |
| NFR-008 | Auditability    | Critical record changes must be traceable.                                                     |
| NFR-009 | Availability    | Availability targets must be agreed with the customer and platform provider.                   |
| NFR-010 | Privacy         | Personal data must be handled according to applicable contractual and regulatory requirements. |

## 10. Business data requirements

The application manages these information categories.

| Data category   | Examples                          | Sensitivity  |
| --------------- | --------------------------------- | ------------ |
| Customer data   | Company, contact, email           | Confidential |
| Property data   | Address, building information     | Confidential |
| Asset data      | Serial numbers, equipment history | Internal     |
| Work-order data | Job details, schedules            | Confidential |
| Technician data | Employee and assignment details   | Confidential |
| Financial data  | Costs, expenses                   | Restricted   |
| SLA data        | Contractual service commitments   | Confidential |
| System data     | Logs and audit records            | Restricted   |

The data-retention policy, data ownership and deletion process must be agreed with each client.

## 11. Business constraints and assumptions

### 11.1 Assumptions

- The organization has a valid Salesforce environment.
- The required Salesforce features are available under its license.
- Customer and property information can be provided.
- Employees have appropriate Salesforce user access.
- The company defines its maintenance priorities and SLA commitments.
- External integrations have appropriate credentials and API access.
- The client will provide business acceptance criteria.

### 11.2 Constraints

- Salesforce governor limits apply.
- Salesforce licensing may restrict functionality.
- External API availability is outside the project's direct control.
- The application must respect Salesforce security.
- Custom functionality must not conflict with existing Salesforce configuration.
- Production deployment requires client authorization.

## 12. Reporting and business KPIs

Business KPIs are defined before reports are built.

| KPI ID  | KPI                               | Calculation                                           |
| ------- | --------------------------------- | ----------------------------------------------------- |
| KPI-001 | Total Requests                    | Count of submitted requests                           |
| KPI-002 | Open Requests                     | Requests not in a terminal status                     |
| KPI-003 | Completed Work Orders             | Count of verified completed jobs                      |
| KPI-004 | SLA Compliance                    | Jobs meeting the applicable SLA ÷ eligible jobs × 100 |
| KPI-005 | Average Response Time             | Average actual response duration                      |
| KPI-006 | Average Resolution Time           | Average actual resolution duration                    |
| KPI-007 | Technician Workload               | Active assigned jobs per technician                   |
| KPI-008 | Maintenance Cost                  | Sum of recorded expenses                              |
| KPI-009 | Preventive Maintenance Completion | Completed scheduled jobs ÷ due scheduled jobs × 100   |
| KPI-010 | Overdue Work Orders               | Open jobs past their applicable deadline              |

Every KPI will have a documented definition, data source, filters, reporting period and authorized audience.

## 13. Business acceptance criteria

The project is ready for business acceptance when:

1. All agreed in-scope functional requirements are implemented.
2. Authorized users can complete their assigned business processes.
3. Unauthorized users cannot access restricted records or fields.
4. Maintenance requests can be processed through the approved lifecycle.
5. Work orders can be assigned, executed and verified.
6. SLA calculations produce correct results against agreed scenarios.
7. Preventive maintenance schedules operate correctly.
8. Reports show accurate data.
9. Critical defects are resolved.
10. UAT is completed and formally approved.

## 14. Risks and mitigation

| Risk                           | Impact | Mitigation                              |
| ------------------------------ | ------ | --------------------------------------- |
| Incorrect object relationships | High   | Approve the ERD before development      |
| Unclear client requirements    | High   | Conduct discovery workshops             |
| Salesforce license limitations | High   | Validate org capabilities early         |
| Complex automation             | Medium | Separate Flow and Apex responsibilities |
| Data security problems         | High   | Perform access testing                  |
| Integration failures           | Medium | Use retries and error logging           |
| Scope expansion                | High   | Formal change request process           |
| Insufficient testing           | High   | Maintain traceable test cases           |

## 15. Requirement traceability

Every requirement must be traceable throughout development. Example:

| Stage                     | FR-REQ-002                                                                 |
| ------------------------- | -------------------------------------------------------------------------- |
| Business requirement      | Every maintenance request must receive a unique reference number.          |
| Salesforce implementation | `Maintenance_Request__c.Name` — Auto Number                                |
| User interface            | Request number displayed on the request record and in list views.          |
| Test case                 | TC-REQ-002 — Create multiple requests and verify unique reference numbers. |
| Acceptance                | Passed                                                                     |

This traceability model is used throughout the documentation. See [Requirement ID conventions](/getting-started/requirement-ids).

## 16. BRD approval

| Stakeholder        | Approval status |
| ------------------ | --------------- |
| Business Owner     | Pending         |
| Project Sponsor    | Pending         |
| Operations Manager | Pending         |
| Technical Lead     | Pending         |

## 17. Document history

| Version | Date       | Author                    | Change        |
| ------- | ---------- | ------------------------- | ------------- |
| 1.0     | 2026-12-23 | FieldOps 360 Project Team | Initial draft |
