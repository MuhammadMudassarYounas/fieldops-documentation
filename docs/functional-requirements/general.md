# General system behaviour

Behaviour that applies to every module. Module pages only describe what is different.

## Purpose and traceability

| BRD item                         | Covered here                              |
| -------------------------------- | ----------------------------------------- |
| SC-013 Security                  | Access principles applied in every module |
| NFR-001                          | Record and field access                   |
| NFR-007                          | Date, time and currency display           |
| NFR-008                          | Audit history                             |
| BR-PR-001, FR-WO-002, FR-AST-002 | Unique reference numbers                  |

## Detailed requirements

### Application and navigation

| ID         | Requirement                                                                                            | Priority |
| ---------- | ------------------------------------------------------------------------------------------------------ | -------- |
| FR-GEN-001 | The system shall provide one Lightning app named **FieldOps 360**, containing every module.            | High     |
| FR-GEN-002 | Each role shall see only the tabs relevant to its work.                                                | High     |
| FR-GEN-003 | Every main record page shall show its key fields in a highlights panel at the top.                     | High     |
| FR-GEN-004 | Every list shall have pre-built views for the most common work, such as "My open work orders".         | High     |
| FR-GEN-005 | Users shall be able to search all FieldOps records by reference number and by name from global search. | High     |

### Reference numbers

| ID         | Requirement                                                                                                                | Priority |
| ---------- | -------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-GEN-010 | The system shall give every request, work order, asset, maintenance plan and expense a unique, read-only reference number. | High     |
| FR-GEN-011 | Reference numbers shall never be reused, even after a record is deleted.                                                   | High     |

| Record              | Format         | Example      |
| ------------------- | -------------- | ------------ |
| Maintenance request | `REQ-{000000}` | `REQ-000123` |
| Work order          | `WO-{000000}`  | `WO-000456`  |
| Asset               | `AST-{000000}` | `AST-000078` |
| Maintenance plan    | `PMP-{00000}`  | `PMP-00012`  |
| Expense             | `EXP-{000000}` | `EXP-000310` |
| Property            | `PRP-{00000}`  | `PRP-00034`  |

### Audit and history

| ID         | Requirement                                                                                                                    | Priority |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------ | -------- |
| FR-GEN-020 | The system shall record who changed the status, priority, owner and assigned technician of requests and work orders, and when. | High     |
| FR-GEN-021 | Authorised users shall see that history on the record page.                                                                    | High     |
| FR-GEN-022 | Every record shall show who created it and last changed it, and when.                                                          | High     |
| FR-GEN-023 | Records that drive SLA or financial reporting shall not be deletable by business users. They are cancelled instead.            | High     |

### Attachments

| ID         | Requirement                                                                                       | Priority |
| ---------- | ------------------------------------------------------------------------------------------------- | -------- |
| FR-GEN-030 | Users shall be able to attach photos and documents to requests, work orders, assets and expenses. | Medium   |
| FR-GEN-031 | Accepted file types: JPG, PNG, HEIC, PDF, DOCX, XLSX. Maximum 25 MB per file.                     | Medium   |

### Notifications

| ID         | Requirement                                                                                 | Priority |
| ---------- | ------------------------------------------------------------------------------------------- | -------- |
| FR-GEN-040 | The system shall send notifications by email and as Salesforce in-app (bell) notifications. | High     |
| FR-GEN-041 | Every notification shall include the record reference number and a link to the record.      | High     |
| FR-GEN-042 | Customer-facing emails shall use branded templates and never show internal notes or costs.  | High     |

### Localisation

| ID         | Requirement                                                                                          | Priority |
| ---------- | ---------------------------------------------------------------------------------------------------- | -------- |
| FR-GEN-050 | Dates, times and numbers shall display in each user's own locale and time zone.                      | High     |
| FR-GEN-051 | Money fields shall support multiple currencies (for example AED, SAR, USD, EUR, GBP).                | Medium   |
| FR-GEN-052 | SLA deadlines shall be calculated in the time zone of the property's service region, not the user's. | High     |

### Errors

| ID         | Requirement                                                                                                           | Priority |
| ---------- | --------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-GEN-060 | Validation messages shall say what is wrong and how to fix it, and appear next to the field concerned where possible. | High     |
| FR-GEN-061 | Unexpected system errors shall show a friendly message to the user and be logged with details for the support team.   | High     |

## Validations and messages

Message wording standard: **what is wrong** + **what to do**. For example:

> A rejection reason is required. Enter why the request is being rejected.

## Acceptance criteria

| ID         | Given                                      | When                          | Then                                                      |
| ---------- | ------------------------------------------ | ----------------------------- | --------------------------------------------------------- |
| AC-GEN-001 | Two users create requests at the same time | Both records are saved        | Each request has a different reference number             |
| AC-GEN-002 | A coordinator changes a request's status   | The change is saved           | The history shows the old value, new value, user and time |
| AC-GEN-003 | A user in Dubai and a user in London       | Both open the same work order | Each sees the scheduled time in their own time zone       |
| AC-GEN-004 | A business user opens a closed work order  | They try to delete it         | The system prevents deletion                              |

## Open questions

| ID         | Question                                                                                     |
| ---------- | -------------------------------------------------------------------------------------------- |
| OQ-GEN-001 | Which notification channels are needed in release 1 beyond email and in-app (SMS, WhatsApp)? |
