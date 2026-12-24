# Property management

## Purpose and traceability

Record every building or site the organisation maintains, and the individual locations inside it (floors, units, plant rooms), so that each job is sent to the right place.

| BRD item                 | Delivered by                       |
| ------------------------ | ---------------------------------- |
| SC-002                   | This module                        |
| FR-PRO-001 to FR-PRO-005 | Detailed requirements below        |
| BR-PR-002                | Request must have a valid property |

## User stories

| ID         | Story                                                                                                                                                         | Requirements           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| US-PRO-001 | As a **Service Coordinator**, I want to register a property with its address and service region, so that jobs go to the right technicians.                    | FR-PRO-001, FR-PRO-003 |
| US-PRO-002 | As a **Service Coordinator**, I want to define locations inside a property, such as "Tower B, Floor 12, Unit 1204", so that technicians find the exact place. | FR-PRO-004             |
| US-PRO-003 | As an **Operations Manager**, I want to see every job done at a property, so that I can spot recurring problems.                                              | FR-PRO-005             |

## Detailed requirements

| ID           | Requirement                                                                                                                        | Priority |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-PRO-001.1 | Authorised users shall create a property with a name, customer, property type, address and service region.                         | High     |
| FR-PRO-002.1 | Every property shall belong to exactly one customer. Moving a property to another customer is restricted to managers.              | High     |
| FR-PRO-003.1 | The system shall store the full address and the map coordinates (latitude and longitude).                                          | High     |
| FR-PRO-003.2 | The property page shall show the location on a map.                                                                                | Medium   |
| FR-PRO-004.1 | Users shall create service locations under a property, in a hierarchy of up to three levels (for example Building > Floor > Unit). | High     |
| FR-PRO-004.2 | Requests and work orders shall be able to point to a property and, optionally, one of its service locations.                       | High     |
| FR-PRO-005.1 | The property page shall list its assets, open requests, and work orders from the last 24 months.                                   | Medium   |
| FR-PRO-005.2 | The property page shall show how many work orders it had in the last 90 days, to highlight problem properties.                     | Low      |

## Screens and fields

### Property

| Field               | Type        | Required | Notes                                                                                      |
| ------------------- | ----------- | -------- | ------------------------------------------------------------------------------------------ |
| Property number     | Auto        | System   | `PRP-00034`                                                                                |
| Property name       | Text        | Yes      | For example "Marina Heights Tower"                                                         |
| Customer            | Lookup      | Yes      | Active customers only                                                                      |
| Property type       | Picklist    | Yes      | Office, Residential building, Villa, Retail, Warehouse, Hotel, Hospital, School, Mixed use |
| Status              | Picklist    | Yes      | Active (default), Inactive                                                                 |
| Address             | Address     | Yes      | Street, city, state/emirate, postal code, country                                          |
| Coordinates         | Geolocation | No       |                                                                                            |
| Service region      | Picklist    | Yes      | Used for technician matching and SLA time zone                                             |
| Site contact        | Lookup      | No       | Contact of the same customer with Site Contact role                                        |
| Access instructions | Long text   | No       | Gate codes, parking, security desk                                                         |
| Floors / units      | Number      | No       | Informational                                                                              |

### Service location

| Field           | Type     | Required | Notes                                                       |
| --------------- | -------- | -------- | ----------------------------------------------------------- |
| Location name   | Text     | Yes      | For example "Floor 12" or "Unit 1204"                       |
| Property        | Lookup   | Yes      |                                                             |
| Parent location | Lookup   | No       | Builds the hierarchy (maximum three levels)                 |
| Location type   | Picklist | Yes      | Building, Floor, Unit, Room, Plant room, Roof, Outdoor area |
| Active          | Checkbox | Yes      |                                                             |

## Validations and messages

| ID         | Rule                                                           | Message                                                         |
| ---------- | -------------------------------------------------------------- | --------------------------------------------------------------- |
| VR-PRO-001 | The property's customer must be Active.                        | You can only add properties to active customers.                |
| VR-PRO-002 | A service location's parent must belong to the same property.  | The parent location must be in the same property.               |
| VR-PRO-003 | The location hierarchy cannot be deeper than three levels.     | Locations can be nested up to three levels deep.                |
| VR-PRO-004 | The site contact must belong to the property's customer.       | The site contact must be a contact of this property's customer. |
| VR-PRO-005 | A service location that has child locations cannot be deleted. | This location has child locations. Move or delete them first.   |

## Notifications

None specific to this module.

## Acceptance criteria

| ID         | Given                                   | When                                                            | Then                                             |
| ---------- | --------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------ |
| AC-PRO-001 | An active customer                      | A coordinator creates a property with all required fields       | The property is saved with a `PRP-` number       |
| AC-PRO-002 | Property "Marina Heights Tower"         | A user creates Floor 12 under it, then Unit 1204 under Floor 12 | Both locations are saved in the hierarchy        |
| AC-PRO-003 | A three-level location exists           | A user adds a fourth level beneath it                           | Save is blocked with message VR-PRO-003          |
| AC-PRO-004 | A property with 3 completed work orders | A manager opens the property                                    | The 3 work orders are listed with their statuses |
