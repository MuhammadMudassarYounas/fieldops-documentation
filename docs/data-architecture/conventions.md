# Naming and modelling conventions

## API names

| Item                   | Convention                                           | Example                                          |
| ---------------------- | ---------------------------------------------------- | ------------------------------------------------ |
| Custom object          | Singular, words joined by underscores                | `Maintenance_Request__c`                         |
| Custom field           | Words joined by underscores, no object name repeated | `Response_Due__c`, not `Request_Response_Due__c` |
| Lookup / master-detail | Named after the parent object                        | `Property__c`, `Work_Order__c`                   |
| Self-lookup            | `Parent_` + name                                     | `Parent_Location__c`                             |
| Checkbox               | A statement that is true or false                    | `Response_Met__c`, `Active__c`                   |
| Date/time              | Ends with `_At__c` for moments, `_Date__c` for dates | `Received_At__c`, `Install_Date__c`              |
| Unique key             | Ends with `_Key__c`, marked Unique and External ID   | `Plan_Due_Key__c`                                |
| Custom metadata        | Ends with `_Setting__mdt`                            | `FieldOps_Setting__mdt`                          |
| Permission set         | `FO360_` + capability                                | `FO360_Request_Manage`                           |

## Every field must have

- A **description** that states the requirement ID it serves, for example _"FR-REQ-001.4 Date and time the request was received."_
- **Help text** when the meaning is not obvious to a business user.
- The correct **field-level security**, set in permission sets only (never in the profile).

## Type rules

| Need                              | Use                                                                      | Avoid                                           |
| --------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------- |
| A fixed list of values            | Restricted picklist                                                      | Free text                                       |
| The same list on several objects  | Global value set                                                         | Copying values per field                        |
| Several values from a list        | Multi-select picklist, only when not used in reports or sharing criteria | Multi-select for status-like data               |
| Money                             | Currency (2 decimals)                                                    | Number                                          |
| A calculated value read on screen | Formula                                                                  | Automation that copies values                   |
| A total of child records          | Roll-up summary (master-detail)                                          | Apex counting                                   |
| Uniqueness across several fields  | A `_Key__c` text field filled by automation, marked Unique               | Duplicate checks in code only                   |
| Long notes                        | Long text area (32,768)                                                  | Rich text, except customer-facing email content |

## Picklists

- All picklists are **restricted** (only defined values can be saved).
- Values are labelled for users; API values equal the label for readability.
- Status picklists are changed only by automation or record actions, never edited directly on the page.

## Auto numbers

Reference formats follow [FR-GEN-010](/functional-requirements/general#reference-numbers). Child records that users never quote get technical formats (`WCI-`, `PCI-`, `TSK-`, `ABS-`).
