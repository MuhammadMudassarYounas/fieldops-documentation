# Customer management

## Purpose and traceability

Hold one trusted record of every customer organisation and the people who may act for it. Every property, request and work order belongs to a customer.

| BRD item                 | Delivered by                     |
| ------------------------ | -------------------------------- |
| SC-001                   | This module                      |
| FR-CUS-001 to FR-CUS-005 | Detailed requirements below      |
| BR-PR-003                | Authorised requester flag        |
| BP-008                   | Contact notification preferences |

## Authorized users

Who can do what in this module. ✓ means allowed. The full rules are in [04 User Roles & Permissions](/permissions/), which wins if the two ever differ.

| Action                                           | Ops Manager | Coordinator | Technician | Vendor Mgr | Finance Mgr | Admin |
| ------------------------------------------------ | :---------: | :---------: | :--------: | :--------: | :---------: | :---: |
| View customers and contacts                      |      ✓      |      ✓      |     ✓      |     ✓      |      ✓      |   ✓   |
| Create and edit customers and contacts           |      ✓      |      ✓      |     —      |     —      |      —      |   ✓   |
| Change a customer's status, deactivate a contact |      ✓      |      ✓      |     —      |     —      |      —      |   ✓   |
| Edit the SLA tier                                |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| See the tax / VAT number                         |      ✓      |      ✓      |     —      |     —      |      ✓      |   ✓   |
| Delete customers and contacts                    |      —      |      —      |     —      |     —      |      —      |   ✓   |

Customers (UR-005) have no access in release 1. A customer portal is open question OQ-REQ-001.

## Preconditions

What must already be true before a user can start the work in this module.

| ID         | Precondition                                                                                                            |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| PC-CUS-001 | The user has the Operations Manager, Service Coordinator or System Administrator permission set group.                  |
| PC-CUS-002 | The customer's country is in the FieldOps 360 country list. An administrator adds missing countries.                    |
| PC-CUS-003 | To add a contact, the customer already exists.                                                                          |
| PC-CUS-004 | To remove the Primary role from a contact, or deactivate it, another active contact is made Primary first (VR-CUS-001). |

## User stories

| ID         | Story                                                                                                                                                                     | Requirements           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| US-CUS-001 | As a **Service Coordinator** (UR-003), I want to create a customer with its contacts, so that I can log requests for them.                                                | FR-CUS-001, FR-CUS-002 |
| US-CUS-002 | As a **Service Coordinator**, I want to see which contacts may raise requests, so that I only accept requests from authorised people.                                     | FR-CUS-002             |
| US-CUS-003 | As an **Operations Manager** (UR-002), I want to see a customer's properties and full maintenance history on one page, so that I can review the account before a meeting. | FR-CUS-003, FR-CUS-004 |

## Detailed requirements

| ID           | Requirement                                                                                                                            | Priority |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-CUS-001.1 | Authorised users shall create a customer with at least a name, customer type, country and status.                                      | High     |
| FR-CUS-001.2 | The system shall warn the user when a customer with a similar name, email or phone already exists, and let them open the existing one. | High     |
| FR-CUS-002.1 | Users shall add, edit and deactivate contacts for a customer.                                                                          | High     |
| FR-CUS-002.2 | Each contact shall have one or more contact roles: Primary, Authorised Requester, Site Contact, Billing.                               | High     |
| FR-CUS-002.3 | Only contacts with the **Authorised Requester** role shall be selectable as the requester on a maintenance request.                    | High     |
| FR-CUS-002.4 | Each contact shall have a preferred notification channel and an option to opt out of non-essential emails.                             | Medium   |
| FR-CUS-003.1 | The customer page shall list all the customer's properties.                                                                            | High     |
| FR-CUS-004.1 | The customer page shall list the customer's requests and work orders, newest first, with status and SLA result.                        | Medium   |
| FR-CUS-004.2 | The customer page shall show totals: open requests, open work orders and work orders completed in the last 12 months.                  | Medium   |
| FR-CUS-005.1 | Authorised users shall update customer details. Changes to status and customer type are recorded in history.                           | High     |
| FR-CUS-005.2 | An **Inactive** or **On Hold** customer shall not be able to have new requests created.                                                | High     |

## User journey

### UJ-CUS-001 — Register a new customer

| Step | Actor       | Action                                                                                                      | System response                                                                                     |
| ---- | ----------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 1    | Coordinator | Opens **Customers** and clicks **New**                                                                      | Shows the customer form with Status set to Active                                                   |
| 2    | Coordinator | Enters name, customer type, country and the other details, then clicks **Save**                             | Checks for possible duplicates (FR-CUS-001.2)                                                       |
| 3    | Coordinator | If a duplicate warning appears: opens the existing customer, or confirms the new one is different and saves | Saves the customer and opens its page                                                               |
| 4    | Coordinator | In **Contacts**, clicks **New** and adds the first contact with the Primary role and an email               | Blocks the save if the first contact is not Primary (VR-CUS-001) or has no valid email (VR-CUS-002) |
| 5    | Coordinator | Adds more contacts, each with one or more roles                                                             | Marks a contact as an authorised requester when it has that role and is active (FR-CUS-002.3)       |
| 6    | —           | —                                                                                                           | The customer is ready for properties ([Property management](./properties))                          |

### UJ-CUS-002 — Change the primary contact

| Step | Actor       | Action                                                                     | System response                                                                                          |
| ---- | ----------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 1    | Coordinator | Opens the contact who will become Primary, adds the Primary role and saves | Removes the Primary role from the previous primary contact in the same save                              |
| 2    | —           | —                                                                          | If the previous primary contact has no other role, blocks the save: give that contact another role first |

### UJ-CUS-003 — Put a customer on hold or make it inactive

| Step | Actor                      | Action                                                            | System response                                                                                               |
| ---- | -------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 1    | Ops Manager or Coordinator | Edits the customer, sets Status to On Hold or Inactive, and saves | Records the change in the customer's history (FR-CUS-005.1)                                                   |
| 2    | —                          | —                                                                 | Blocks Inactive while the customer has open work orders (VR-CUS-003)                                          |
| 3    | —                          | —                                                                 | From now on, no new request can be created for the customer (FR-CUS-005.2). Existing properties stay editable |

## Screens and fields

### Customer

| Field            | Type          | Required | Notes                                                          |
| ---------------- | ------------- | -------- | -------------------------------------------------------------- |
| Customer name    | Text          | Yes      |                                                                |
| Customer type    | Picklist      | Yes      | Commercial, Residential, Government, Internal                  |
| Status           | Picklist      | Yes      | Active (default), On Hold, Inactive                            |
| Industry         | Picklist      | No       | Real estate, Hospitality, Retail, Healthcare, Education, Other |
| Phone            | Phone         | No       |                                                                |
| Email            | Email         | No       |                                                                |
| Website          | URL           | No       |                                                                |
| Billing address  | Address       | No       |                                                                |
| Country          | Picklist      | Yes      | Drives default currency and time zone                          |
| Default currency | Currency code | Yes      | Defaults from country                                          |
| SLA tier         | Picklist      | No       | Standard, Premium. See [SLA management](./sla)                 |
| Account manager  | User          | No       | Internal owner of the relationship                             |
| Tax / VAT number | Text          | No       |                                                                |

### Contact

| Field                 | Type         | Required  | Notes                                                |
| --------------------- | ------------ | --------- | ---------------------------------------------------- |
| First name, last name | Text         | Last name |                                                      |
| Customer              | Lookup       | Yes       |                                                      |
| Job title             | Text         | No        |                                                      |
| Email                 | Email        | Yes       | Needed for notifications                             |
| Mobile                | Phone        | No        |                                                      |
| Contact roles         | Multi-select | Yes       | Primary, Authorised Requester, Site Contact, Billing |
| Preferred channel     | Picklist     | No        | Email (default), Phone                               |
| Active                | Checkbox     | Yes       | Default ticked                                       |

## Buttons and actions

| Button or action | Where                                      | Who sees it                     | What it does                                               | Rules                                                                                                             |
| ---------------- | ------------------------------------------ | ------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| New (customer)   | Customers tab                              | Ops Manager, Coordinator, Admin | Opens the customer form                                    | Required fields; duplicate check (FR-CUS-001.2)                                                                   |
| Edit             | Customer page                              | Ops Manager, Coordinator, Admin | Edits the customer's details                               | Only Ops Manager and Admin can change the SLA tier                                                                |
| New (contact)    | Customer page, Contacts list; Contacts tab | Ops Manager, Coordinator, Admin | Adds a contact to the customer                             | VR-CUS-001, VR-CUS-002                                                                                            |
| Edit (contact)   | Contact page                               | Ops Manager, Coordinator, Admin | Changes roles, preferred channel, email opt-out and Active | VR-CUS-001                                                                                                        |
| New (property)   | Customer page, Properties list             | Ops Manager, Coordinator, Admin | Adds a property for this customer                          | VR-PRO-001                                                                                                        |
| Delete           | Customer and contact pages                 | Admin                           | Deletes the record                                         | A customer with properties can't be deleted; the Primary contact can't be deleted while other contacts are active |

## Validations and messages

| ID         | Rule                                                                              | Message                                                                             |
| ---------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| VR-CUS-001 | A customer must have exactly one active Primary contact once it has any contacts. | This customer needs one active primary contact. Mark one contact as Primary.        |
| VR-CUS-002 | A contact's email must be a valid email address.                                  | Enter a valid email address, for example `name@company.com`.                        |
| VR-CUS-003 | A customer cannot be set to Inactive while it has open work orders.               | This customer has open work orders. Close or cancel them before making it inactive. |

## Notifications

None specific to this module.

## Acceptance criteria

| ID         | Given                                           | When                                                                       | Then                                                           |
| ---------- | ----------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------- |
| AC-CUS-001 | A coordinator is on the Customers tab           | They create "Al Noor Towers LLC" with type, country and status             | The customer is saved and shows the country's default currency |
| AC-CUS-002 | Customer "Al Noor Towers LLC" exists            | A coordinator creates "Al Noor Towers L.L.C."                              | The system warns about a possible duplicate                    |
| AC-CUS-003 | A contact without the Authorised Requester role | A coordinator creates a request and searches for that contact as requester | The contact cannot be selected                                 |
| AC-CUS-004 | A customer has an open work order               | A user sets the customer to Inactive                                       | Save is blocked with message VR-CUS-003                        |
| AC-CUS-005 | A customer is On Hold                           | A coordinator tries to create a request for it                             | The request cannot be created                                  |

## Open questions

| ID         | Question                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------ |
| OQ-CUS-001 | Can one contact be authorised for several customer accounts (for example a facility consultant)? |
