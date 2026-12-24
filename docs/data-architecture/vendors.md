# Vendors — `Vendor__c`

Columns as on [Customers and properties](./customers-properties).

| Label                | API name                  | Type                                            | Req    | Notes                                                     | Source       |
| -------------------- | ------------------------- | ----------------------------------------------- | ------ | --------------------------------------------------------- | ------------ |
| Vendor name          | `Name`                    | Text (80)                                       | Yes    |                                                           | FR-VEN-001.1 |
| Status               | `Status__c`               | Picklist                                        | Yes    | Pending approval (default), Approved, Suspended, Inactive | FR-VEN-001.2 |
| Usable               | `Is_Usable__c`            | Formula (checkbox)                              | System | Approved and (insurance expiry blank or today or later)   | FR-VEN-001.3 |
| Service categories   | `Service_Categories__c`   | Multi-select (global: FO360 Service Categories) | Yes    |                                                           | FR-VEN-002.1 |
| Service regions      | `Service_Regions__c`      | Multi-select (global: FO360 Service Regions)    | No     |                                                           | FR-VEN-001.1 |
| Primary contact      | `Primary_Contact_Name__c` | Text (80)                                       | No     |                                                           | FR-VEN-001.1 |
| Email                | `Email__c`                | Email                                           | Yes    |                                                           | VR-VEN-001   |
| Phone                | `Phone__c`                | Phone                                           | No     |                                                           | FR-VEN-001.1 |
| Trade licence number | `Trade_Licence_Number__c` | Text (50)                                       | No     |                                                           | FR-VEN-001.1 |
| Insurance expiry     | `Insurance_Expiry__c`     | Date                                            | No     |                                                           | FR-VEN-001.3 |
| Rating               | `Rating__c`               | Number (1,0)                                    | No     | 1 to 5                                                    | FR-VEN-001.1 |

Vendor lookups on work orders and expenses filter on `Is_Usable__c = true`. Because multi-select picklists cannot be used in lookup filters, the category match (FR-VEN-002.2) is checked by a validation in automation.
