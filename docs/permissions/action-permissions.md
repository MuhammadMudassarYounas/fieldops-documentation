# Action permissions

Some actions are more sensitive than editing a record. Each is protected by a **custom permission**, checked by the button, the automation and a validation rule, so it cannot be bypassed through another screen or the API.

| Custom permission                 | Allows                                 | FRS reference          | Ops Manager | Coordinator | Technician | Finance Mgr | Admin |
| --------------------------------- | -------------------------------------- | ---------------------- | :---------: | :---------: | :--------: | :---------: | :---: |
| `FO360_Approve_Request`           | Approve, reject or cancel a request    | FR-REQ-006, FR-REQ-007 |      ✓      |      ✓      |            |             |   ✓   |
| `FO360_Set_Critical_Priority`     | Set or change priority to Critical     | FR-REQ-004.2           |      ✓      |      ✓      |            |             |   ✓   |
| `FO360_Reopen_Request`            | Reopen a Resolved request              | FR-REQ-008.3           |      ✓      |      ✓      |            |             |   ✓   |
| `FO360_Assign_Technician`         | Assign or reassign technicians         | FR-WO-004, FR-TEC-006  |      ✓      |      ✓      |            |             |   ✓   |
| `FO360_Override_Assignment_Clash` | Assign despite a clash, with a reason  | FR-TEC-006.5           |      ✓      |      ✓      |            |             |   ✓   |
| `FO360_Close_Work_Order`          | Verify and close, or return for rework | FR-WO-008              |      ✓      |      ✓      |            |             |   ✓   |
| `FO360_Cancel_Work_Order`         | Cancel a work order                    | VR-WO-008              |      ✓      |      ✓      |            |             |   ✓   |
| `FO360_Decommission_Asset`        | Set an asset to Decommissioned         | AST status model       |      ✓      |             |            |             |   ✓   |
| `FO360_Move_Property_Customer`    | Move a property to another customer    | FR-PRO-002.1           |      ✓      |             |            |             |   ✓   |
| `FO360_Approve_Expense`           | Approve or reject submitted expenses   | FR-EXP-003.2           |      ✓      |             |            |      ✓      |   ✓   |
| `FO360_Explain_SLA_Breach`        | Record a breach reason                 | FR-SLA-005.3           |      ✓      |             |            |             |   ✓   |
| `FO360_Approve_Vendor`            | Move a vendor to Approved or Suspended | FR-VEN-001.2           |      ✓      |             |            |             |   ✓   |

The Vendor Manager receives `FO360_Approve_Vendor` as well. Technicians have no custom permissions: what they can do is defined by the work order status model and their assignment.

## How enforcement works

| Layer           | Example for `FO360_Close_Work_Order`                                                              |
| --------------- | ------------------------------------------------------------------------------------------------- |
| User interface  | The **Close** button is visible only to users with the permission                                 |
| Automation      | The close action checks the permission before changing status                                     |
| Validation rule | Any save that sets status to Closed without the permission fails, including imports and API calls |
