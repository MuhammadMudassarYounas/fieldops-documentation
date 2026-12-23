# Customer management

## Purpose and traceability

Hold one trusted record of every customer organisation and the people who may act for it. Every property, request and work order belongs to a customer.

| BRD item                 | Delivered by                     |
| ------------------------ | -------------------------------- |
| SC-001                   | This module                      |
| FR-CUS-001 to FR-CUS-005 | Detailed requirements below      |
| BR-PR-003                | Authorised requester flag        |
| BP-008                   | Contact notification preferences |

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
