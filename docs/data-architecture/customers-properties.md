# Customers and properties

Columns: **Req** = required on save (Yes, No, or Cond = conditional, see notes). **Source** = the FRS requirement the field serves.

## Account — record type Customer

Standard object (ADR-002). Only FieldOps fields and the standard fields FieldOps uses are listed.

| Label                            | API name                       | Type                               | Req | Notes                                                             | Source       |
| -------------------------------- | ------------------------------ | ---------------------------------- | --- | ----------------------------------------------------------------- | ------------ |
| Customer name                    | `Name`                         | Standard text                      | Yes |                                                                   | FR-CUS-001.1 |
| Record type                      | `RecordTypeId`                 | Standard                           | Yes | `Customer`                                                        | ADR-002      |
| Customer type                    | `Customer_Type__c`             | Picklist                           | Yes | Commercial, Residential, Government, Internal                     | FR-CUS-001.1 |
| Customer status                  | `Customer_Status__c`           | Picklist                           | Yes | Active (default), On Hold, Inactive                               | FR-CUS-005.2 |
| Industry                         | `Industry`                     | Standard picklist                  | No  | Values per FRS                                                    | FR-CUS-001.1 |
| Phone                            | `Phone`                        | Standard phone                     | No  |                                                                   |              |
| Email                            | `Email__c`                     | Email                              | No  | Account has no standard email field; also used to find duplicates | FR-CUS-001.2 |
| Website                          | `Website`                      | Standard URL                       | No  |                                                                   |              |
| Billing address                  | `BillingAddress`               | Standard address                   | No  |                                                                   |              |
| Country                          | `Country__c`                   | Picklist (global: FO360 Countries) | Yes | Drives default currency                                           | FR-CUS-001.1 |
| Currency                         | `CurrencyIsoCode`              | Standard (multi-currency)          | Yes | Defaulted from country by automation (ADR-005)                    | FR-GEN-051   |
| SLA tier                         | `SLA_Tier__c`                  | Picklist                           | No  | Standard (default), Premium                                       | FR-SLA-001.3 |
| Account manager                  | `Account_Manager__c`           | Lookup (User)                      | No  |                                                                   | FR-CUS-001.1 |
| Tax / VAT number                 | `Tax_Number__c`                | Text (50)                          | No  | Restricted field access                                           | FR-CUS-001.1 |
| Open requests                    | `Open_Request_Count__c`        | Number                             | No  | Maintained by automation (lookup, so no roll-up)                  | FR-CUS-004.2 |
| Open work orders                 | `Open_Work_Order_Count__c`     | Number                             | No  | Maintained by automation (lookup, so no roll-up)                  | FR-CUS-004.2 |
| Work orders completed, 12 months | `Completed_Work_Orders_12M__c` | Number                             | No  | Maintained nightly                                                | FR-CUS-004.2 |

Duplicate rule: **FO360 Customer duplicate** on name (fuzzy), email, phone and website, action _Alert_ (FR-CUS-001.2).

## Contact

| Label                | API name                     | Type                  | Req    | Notes                                                                                     | Source       |
| -------------------- | ---------------------------- | --------------------- | ------ | ----------------------------------------------------------------------------------------- | ------------ |
| First / last name    | `FirstName`, `LastName`      | Standard              | Last   |                                                                                           | FR-CUS-002.1 |
| Customer             | `AccountId`                  | Standard lookup       | Yes    |                                                                                           | FR-CUS-002.1 |
| Job title            | `Title`                      | Standard              | No     |                                                                                           |              |
| Email                | `Email`                      | Standard email        | Yes    | Required by validation rule for FieldOps contacts                                         | FR-CUS-002.1 |
| Mobile               | `MobilePhone`                | Standard phone        | No     |                                                                                           |              |
| Contact roles        | `Contact_Roles__c`           | Multi-select picklist | Yes    | Primary, Authorised Requester, Site Contact, Billing                                      | FR-CUS-002.2 |
| Authorised requester | `Is_Authorised_Requester__c` | Formula (checkbox)    | System | `INCLUDES(Contact_Roles__c, 'Authorised Requester') && Active__c`; used in lookup filters | FR-CUS-002.3 |
| Preferred channel    | `Preferred_Channel__c`       | Picklist              | No     | Email (default), Phone                                                                    | FR-CUS-002.4 |
| Email opt-out        | `HasOptedOutOfEmail`         | Standard checkbox     | No     | Non-essential emails only                                                                 | FR-CUS-002.4 |
| Active               | `Active__c`                  | Checkbox              | Yes    | Default true                                                                              | FR-CUS-002.1 |

## Property — `Property__c`

| Label                | API name                 | Type                                     | Req    | Notes                                 | Source       |
| -------------------- | ------------------------ | ---------------------------------------- | ------ | ------------------------------------- | ------------ |
| Property name        | `Name`                   | Text (80)                                | Yes    |                                       | FR-PRO-001.1 |
| Property number      | `Property_Number__c`     | Auto number                              | System | `PRP-{00000}`                         | FR-GEN-010   |
| Customer             | `Customer__c`            | Lookup (Account)                         | Yes    | Filter: active Customer accounts      | FR-PRO-002.1 |
| Property type        | `Property_Type__c`       | Picklist                                 | Yes    | Values per FRS                        | FR-PRO-001.1 |
| Status               | `Status__c`              | Picklist                                 | Yes    | Active (default), Inactive            | FR-PRO-001.1 |
| Street               | `Street__c`              | Text area (255)                          | Yes    |                                       | FR-PRO-003.1 |
| City                 | `City__c`                | Text (80)                                | Yes    |                                       | FR-PRO-003.1 |
| State / emirate      | `State_Province__c`      | Text (80)                                | No     |                                       | FR-PRO-003.1 |
| Postal code          | `Postal_Code__c`         | Text (20)                                | No     |                                       | FR-PRO-003.1 |
| Country              | `Country__c`             | Picklist (global: FO360 Countries)       | Yes    |                                       | FR-PRO-003.1 |
| Coordinates          | `Coordinates__c`         | Geolocation (6 decimals)                 | No     | Shown on a map component              | FR-PRO-003.2 |
| Service region       | `Service_Region__c`      | Picklist (global: FO360 Service Regions) | Yes    | Technician matching and SLA time zone | FR-PRO-001.1 |
| Site contact         | `Site_Contact__c`        | Lookup (Contact)                         | No     | Filter: contacts of the same customer | VR-PRO-004   |
| Access instructions  | `Access_Instructions__c` | Long text (32,768)                       | No     |                                       | FR-PRO-001.1 |
| Floors               | `Floors__c`              | Number (4,0)                             | No     |                                       |              |
| Units                | `Units__c`               | Number (6,0)                             | No     |                                       |              |
| Work orders, 90 days | `Recent_Work_Orders__c`  | Number                                   | System | Maintained nightly                    | FR-PRO-005.2 |

## Service location — `Service_Location__c`

| Label           | API name             | Type                      | Req    | Notes                                         | Source       |
| --------------- | -------------------- | ------------------------- | ------ | --------------------------------------------- | ------------ |
| Location name   | `Name`               | Text (80)                 | Yes    |                                               | FR-PRO-004.1 |
| Property        | `Property__c`        | Master-detail (Property)  | Yes    |                                               | FR-PRO-004.1 |
| Parent location | `Parent_Location__c` | Lookup (Service location) | No     | Filter: same property                         | VR-PRO-002   |
| Location type   | `Location_Type__c`   | Picklist                  | Yes    | Values per FRS                                | FR-PRO-004.1 |
| Level           | `Level__c`           | Number (1,0)              | System | 1 + parent's level; validation blocks above 3 | VR-PRO-003   |
| Full path       | `Full_Path__c`       | Text (255)                | System | For example "Tower B › Floor 12 › Unit 1204"  | FR-PRO-004.2 |
| Active          | `Active__c`          | Checkbox                  | Yes    | Default true                                  | FR-PRO-004.1 |
