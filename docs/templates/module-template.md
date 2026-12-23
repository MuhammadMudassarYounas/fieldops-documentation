# Module template

Every module specification in this documentation uses the same 12 parts, in this order. Copy this page when starting a new module.

## 1. Business purpose

Why the module exists and which business problems (`BP-`) and objectives (`BO-`) it serves.

## 2. Business requirements

The business-level needs, with their IDs from the [Business Requirements Document](/business-requirements/).

## 3. User stories

> As a **&lt;role&gt;**, I want **&lt;capability&gt;** so that **&lt;benefit&gt;**.

Each story references the user role (`UR-`) and the functional requirements it covers.

## 4. Functional requirements

| Requirement ID | Requirement | Priority |
| -------------- | ----------- | -------- |
| FR-XXX-001     |             |          |

## 5. User journey

Step-by-step flow of the user through the module, with a diagram where helpful.

## 6. Salesforce configuration

Apps, tabs, page layouts, record types, list views and Lightning pages.

## 7. Object and field specifications

| Object | Field API name | Type | Required | Description | Requirement ID |
| ------ | -------------- | ---- | -------- | ----------- | -------------- |
|        |                |      |          |             |                |

## 8. Permissions and security

Object, field and record access per role, and the permission sets that grant it.

## 9. Automation and technical design

Flows, Apex classes, triggers and Lightning Web Components, and why each tool was chosen.

## 10. Validation and error handling

Validation rules, error messages and how failures are handled and logged.

## 11. Test scenarios

| Test case ID | Scenario | Steps | Expected result | Requirement ID |
| ------------ | -------- | ----- | --------------- | -------------- |
| TC-XXX-001   |          |       |                 |                |

## 12. Acceptance criteria

The conditions the business signs off before the module is accepted.
