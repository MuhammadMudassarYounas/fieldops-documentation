# Asset management

## Purpose and traceability

Keep a register of the equipment the organisation maintains (chillers, lifts, pumps, generators, fire panels) and the full service history of each item, so that repeat failures and warranty claims are visible.

| BRD item                 | Delivered by                |
| ------------------------ | --------------------------- |
| SC-003                   | This module                 |
| FR-AST-001 to FR-AST-005 | Detailed requirements below |
| BP-004, BO-004           | Asset service history       |

## Authorized users

Who can do what in this module. ✓ means allowed. The full rules are in [04 User Roles & Permissions](/permissions/), which wins if the two ever differ.

| Action                                 | Ops Manager | Coordinator | Technician | Vendor Mgr | Finance Mgr | Admin |
| -------------------------------------- | :---------: | :---------: | :--------: | :--------: | :---------: | :---: |
| View assets and their service history  |      ✓      |      ✓      |     ✓      |     ✓      |      ✓      |   ✓   |
| Register and edit assets               |      ✓      |      ✓      |     —      |     —      |      —      |   ✓   |
| Change asset status on an assigned job |      ✓      |      ✓      |     ✓      |     —      |      —      |   ✓   |
| Decommission an asset                  |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| Delete assets                          |      —      |      —      |     —      |     —      |      —      |   ✓   |

Technicians can change only an asset's status, and only on a job assigned to them (FR-WO-006.3). Decommissioning needs `FO360_Decommission_Asset`. Costs in the service history are hidden from technicians ([Field access](/permissions/field-access)).

## Preconditions

What must already be true before a user can start the work in this module.

| ID         | Precondition                                                                                          |
| ---------- | ----------------------------------------------------------------------------------------------------- |
| PC-AST-001 | The property exists.                                                                                  |
| PC-AST-002 | To link a service location, it belongs to the asset's property (VR-AST-003).                          |
| PC-AST-003 | The asset categories list is set up.                                                                  |
| PC-AST-004 | To decommission, the user has `FO360_Decommission_Asset` and the asset is not already Decommissioned. |

## User stories

| ID         | Story                                                                                                                             | Requirements           |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| US-AST-001 | As an **Operations Manager**, I want to register each piece of equipment at a property, so that it can be maintained and tracked. | FR-AST-001, FR-AST-003 |
| US-AST-002 | As a **Field Technician** (UR-004), I want to see an asset's past jobs before I start work, so that I know what was done before.  | FR-AST-005             |
| US-AST-003 | As an **Operations Manager**, I want to see which assets are under warranty, so that we claim repairs from the manufacturer.      | FR-AST-004             |

## Detailed requirements

| ID           | Requirement                                                                                                         | Priority |
| ------------ | ------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-AST-001.1 | Authorised users shall register an asset with name, category, property and status.                                  | High     |
| FR-AST-002.1 | Each asset shall receive a system asset number (`AST-000078`). The manufacturer serial number is stored separately. | High     |
| FR-AST-002.2 | The serial number shall be unique within the same manufacturer.                                                     | High     |
| FR-AST-003.1 | Each asset shall belong to one property and, optionally, one service location in that property.                     | High     |
| FR-AST-004.1 | The system shall store install date, warranty start and end dates, and warranty provider.                           | Medium   |
| FR-AST-004.2 | The system shall show a warranty status: In warranty, Expiring (within 60 days), Expired, Unknown.                  | Medium   |
| FR-AST-005.1 | The asset page shall list every work order for the asset, with date, work type, technician, outcome and cost.       | High     |
| FR-AST-005.2 | The asset page shall show the last service date and the next planned maintenance date.                              | High     |
| FR-AST-005.3 | When an asset is moved to another location, the old and new locations shall be recorded in history.                 | Medium   |

## User journey

### UJ-AST-001 — Register an asset

| Step | Actor       | Action                                                                                                         | System response                                                                                                                           |
| ---- | ----------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Ops Manager | On the property page, clicks **New** in Assets                                                                 | Shows the asset form with the property filled in, Status Operational and Criticality Medium                                               |
| 2    | Ops Manager | Enters name, category, service location, manufacturer, model, serial number, install date and warranty details | —                                                                                                                                         |
| 3    | Ops Manager | Saves                                                                                                          | Checks VR-AST-001, VR-AST-002, VR-AST-003, VR-AST-005 and VR-AST-006. Gives the asset an `AST-` number and calculates its warranty status |

### UJ-AST-002 — Check an asset's history before a job

| Step | Actor      | Action                                      | System response                                                                                                                        |
| ---- | ---------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Technician | Opens the asset from an assigned work order | Shows the asset page                                                                                                                   |
| 2    | Technician | Reads the service history                   | Lists every work order with date, work type, technician and outcome, plus the last service date and the next planned date (FR-AST-005) |

### UJ-AST-003 — Decommission an asset

| Step | Actor       | Action                                     | System response                                                                                                                           |
| ---- | ----------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Ops Manager | On the asset page, clicks **Decommission** | Asks for confirmation                                                                                                                     |
| 2    | Ops Manager | Confirms                                   | Sets Status to Decommissioned. The asset can't be chosen on new requests or work orders (VR-AST-004) and can't return to an active status |

## Screens and fields

| Field                | Type     | Required | Notes                                                                                                 |
| -------------------- | -------- | -------- | ----------------------------------------------------------------------------------------------------- |
| Asset number         | Auto     | System   | `AST-000078`                                                                                          |
| Asset name           | Text     | Yes      | For example "Chiller 2 — Roof"                                                                        |
| Category             | Picklist | Yes      | HVAC, Electrical, Plumbing, Lift & escalator, Fire & safety, Generator, Pumps, Building fabric, Other |
| Property             | Lookup   | Yes      |                                                                                                       |
| Service location     | Lookup   | No       | Must belong to the property                                                                           |
| Status               | Picklist | Yes      | Operational (default), Needs attention, Out of service, Decommissioned                                |
| Criticality          | Picklist | Yes      | Critical, High, Medium (default), Low. Used to suggest request priority                               |
| Manufacturer         | Text     | No       |                                                                                                       |
| Model                | Text     | No       |                                                                                                       |
| Serial number        | Text     | No       |                                                                                                       |
| Install date         | Date     | No       |                                                                                                       |
| Warranty start / end | Date     | No       |                                                                                                       |
| Warranty provider    | Text     | No       |                                                                                                       |
| Warranty status      | Formula  | System   | See FR-AST-004.2                                                                                      |
| Last service date    | Date     | System   | Updated when a work order on this asset is closed                                                     |
| Next planned date    | Date     | System   | From the earliest active maintenance plan                                                             |

### Status model

```mermaid
stateDiagram-v2
    [*] --> Operational
    Operational --> NeedsAttention: Fault reported
    NeedsAttention --> Operational: Repair closed
    NeedsAttention --> OutOfService: Unsafe or failed
    NeedsAttention --> Decommissioned: Manager retires asset
    OutOfService --> Operational: Repair closed
    Operational --> Decommissioned: Manager retires asset
    OutOfService --> Decommissioned: Manager retires asset
    Decommissioned --> [*]
```

| From              | To             | Who                                        |
| ----------------- | -------------- | ------------------------------------------ |
| Any active status | Decommissioned | Operations Manager only                    |
| Decommissioned    | Any            | Not allowed                                |
| Others            | Others         | Coordinator, Technician on an assigned job |

## Buttons and actions

| Button or action | Where                                  | Who sees it                     | What it does                                     | Rules                                                  |
| ---------------- | -------------------------------------- | ------------------------------- | ------------------------------------------------ | ------------------------------------------------------ |
| New (asset)      | Assets tab; property page, Assets list | Ops Manager, Coordinator, Admin | Opens the asset form                             | VR-AST-001 to VR-AST-006                               |
| Edit             | Asset page                             | Ops Manager, Coordinator, Admin | Edits the asset                                  | Technicians can change only Status, on an assigned job |
| Decommission     | Asset page                             | Ops Manager, Admin              | Sets Status to Decommissioned after confirmation | `FO360_Decommission_Asset`; cannot be undone           |
| Delete           | Asset page                             | Admin                           | Deletes the asset                                | —                                                      |

## Validations and messages

| ID         | Rule                                                                                                               | Message                                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| VR-AST-001 | Warranty end date must be on or after warranty start date.                                                         | Warranty end date can't be before the start date.                    |
| VR-AST-002 | Install date cannot be in the future.                                                                              | Install date can't be in the future.                                 |
| VR-AST-003 | The service location must belong to the asset's property.                                                          | Choose a service location in this asset's property.                  |
| VR-AST-004 | A decommissioned asset cannot be selected on a new request or work order.                                          | This asset is decommissioned and can't be used on new jobs.          |
| VR-AST-005 | Serial number must be unique for the same manufacturer.                                                            | Another asset from this manufacturer already has this serial number. |
| VR-AST-006 | A new asset must belong to an active property. Existing assets stay editable when their property becomes inactive. | Choose an active property.                                           |

## Notifications

| ID         | When                                    | Who                | Channel       |
| ---------- | --------------------------------------- | ------------------ | ------------- |
| NT-AST-001 | Warranty ends in 60 days                | Operations Manager | In-app, email |
| NT-AST-002 | A Critical asset becomes Out of service | Operations Manager | In-app, email |

## Acceptance criteria

| ID         | Given                                | When                                   | Then                                                        |
| ---------- | ------------------------------------ | -------------------------------------- | ----------------------------------------------------------- |
| AC-AST-001 | An active property                   | A manager registers "Chiller 2"        | The asset is saved with an `AST-` number                    |
| AC-AST-002 | Warranty end date is 30 days away    | A user opens the asset                 | Warranty status shows "Expiring"                            |
| AC-AST-003 | An asset with two closed work orders | A technician opens the asset           | Both jobs are listed and Last service date is the later one |
| AC-AST-004 | A decommissioned asset               | A coordinator creates a request for it | The asset cannot be selected (VR-AST-004)                   |
