# Access test cases

Every access rule is proven by a test (SP-008). QA runs these with real test users for each persona, logged in as that user, before every release. Automated Apex tests cover the same rules using `System.runAs`.

| ID         | Persona      | Scenario                                                                                             | Expected result                                          | Rule tested                 |
| ---------- | ------------ | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | --------------------------- |
| TC-SEC-001 | Technician A | Open the work order list                                                                             | Sees only work orders assigned to A                      | SP-004, AS-001              |
| TC-SEC-002 | Technician A | Open the URL of a work order assigned to Technician B                                                | "Insufficient privileges"                                | OWD Private                 |
| TC-SEC-003 | Technician A | WO-1 is reassigned from A to B, then A opens WO-1                                                    | A has no access; B has Read/Write                        | AS-003                      |
| TC-SEC-004 | Technician   | Open an assigned work order                                                                          | Estimated cost and Actual cost are not visible           | Field access                |
| TC-SEC-005 | Technician   | Edit the asset's model on an assigned job                                                            | Field is read-only; only Status is editable              | Field access                |
| TC-SEC-006 | Coordinator  | Delete a maintenance request                                                                         | No Delete option; API delete fails                       | SP-005                      |
| TC-SEC-007 | Coordinator  | Set priority to Critical                                                                             | Allowed                                                  | FO360_Set_Critical_Priority |
| TC-SEC-008 | Technician   | Change a request's priority                                                                          | Field is read-only                                       | Field access                |
| TC-SEC-009 | Coordinator  | Approve an expense                                                                                   | No Approve action; status change fails                   | FO360_Approve_Expense       |
| TC-SEC-010 | Finance Mgr  | Approve an expense they submitted                                                                    | Blocked with VR-EXP-005                                  | SP-006                      |
| TC-SEC-011 | Finance Mgr  | Open any work order                                                                                  | Can read it and its expenses; cannot edit the work order | Object access               |
| TC-SEC-012 | Vendor Mgr   | Open a maintenance request                                                                           | No access                                                | Object access               |
| TC-SEC-013 | Coordinator  | Edit an SLA policy                                                                                   | Read-only                                                | FO360_SLA_Admin             |
| TC-SEC-014 | Admin        | Delete an SLA breach                                                                                 | Not possible                                             | SP-005                      |
| TC-SEC-015 | Coordinator  | Close a Completed work order through a data import that sets status = Closed, without the permission | The row fails with a permission error                    | Action enforcement          |
| TC-SEC-016 | Ops Manager  | View requests owned by any coordinator                                                               | All visible through the role hierarchy                   | Role hierarchy              |
| TC-SEC-017 | Technician   | Run the "Work orders by status" report                                                               | Report contains only their own jobs                      | FR-REP-006.1                |
| TC-SEC-018 | Any persona  | Open a record type they have no object access to, through global search                              | It does not appear in results                            | Object access               |

## Test users

QA keeps one active test user per persona in every test environment, named `fo360.<persona>@<org domain>`, with no other permissions than their group.
