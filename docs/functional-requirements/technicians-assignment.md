# Technicians and assignment

## Purpose and traceability

Keep a profile of every technician (skills, region, working hours, availability) and help coordinators pick the right technician for each job without clashes. This module delivers business process BP-PR-003.

| BRD item                  | Delivered by                           |
| ------------------------- | -------------------------------------- |
| SC-006, SC-007, BP-PR-003 | This module                            |
| FR-TEC-001 to FR-TEC-005  | Detailed requirements below            |
| FR-WO-004                 | Assignment screen                      |
| BP-003, BO-002            | Suggested technicians, assignment time |

## Authorized users

Who can do what in this module. ✓ means allowed. The full rules are in [04 User Roles & Permissions](/permissions/), which wins if the two ever differ.

| Action                                          | Ops Manager | Coordinator | Technician | Vendor Mgr | Finance Mgr | Admin |
| ----------------------------------------------- | :---------: | :---------: | :--------: | :--------: | :---------: | :---: |
| View technicians                                |      ✓      |      ✓      |     ✓      |     —      |      ✓      |   ✓   |
| Register technicians                            |      —      |      —      |     —      |     —      |      —      |   ✓   |
| Edit a technician's status, hours and job limit |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| Add and edit skills                             |      ✓      |      —      |     —      |     —      |      —      |   ✓   |
| Record absences                                 |      ✓      |      ✓      |     —      |     —      |      —      |   ✓   |
| Assign or reassign technicians                  |      ✓      |      ✓      |     —      |     —      |      —      |   ✓   |
| Assign despite a clash                          |      ✓      |      ✓      |     —      |     —      |      —      |   ✓   |
| View the technician calendar                    |      ✓      |      ✓      |     —      |     —      |      —      |   ✓   |
| Use "My jobs" lists                             |      —      |      —      |     ✓      |     —      |      —      |   —   |
| Delete technicians and skills                   |      —      |      —      |     —      |     —      |      —      |   ✓   |

Assigning needs `FO360_Assign_Technician`. Assigning despite a clash also needs `FO360_Override_Assignment_Clash`. Technicians see their own employee data only.

## Preconditions

What must already be true before a user can start the work in this module.

| ID         | Precondition                                                                                                                                                          |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PC-TEC-001 | The technician has a Salesforce user. The licence type is open question OQ-TEC-001.                                                                                   |
| PC-TEC-002 | The service region and skill lists are set up.                                                                                                                        |
| PC-TEC-003 | To assign, the work order is Scheduled with start, end and required skills (FR-WO-003).                                                                               |
| PC-TEC-004 | At least one Active technician has every required skill and no absence at that time. If none does, the list is empty and the coordinator reschedules or subcontracts. |

## User stories

| ID         | Story                                                                                                                                     | Requirements           |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| US-TEC-001 | As a **System Administrator** (UR-001), I want to register technicians with skills and region, so that they can receive jobs.             | FR-TEC-001, FR-TEC-002 |
| US-TEC-002 | As a **Service Coordinator**, I want a list of suitable, available technicians when I assign a job, so that I don't have to phone around. | FR-TEC-003, FR-WO-004  |
| US-TEC-003 | As a **Service Coordinator**, I want to see each technician's jobs on a calendar, so that I can balance the workload.                     | FR-TEC-004             |
| US-TEC-004 | As a **Field Technician**, I want one list of my jobs for today and this week, so that I can plan my route.                               | FR-TEC-005             |

## Detailed requirements

### Technician profile

| ID           | Requirement                                                                                                              | Priority |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ | -------- |
| FR-TEC-001.1 | Administrators shall register a technician linked to a Salesforce user, with employee ID, phone, home region and status. | High     |
| FR-TEC-001.2 | Technician status shall be Active, On leave or Inactive. Only Active technicians can be assigned.                        | High     |
| FR-TEC-002.1 | Each technician shall have one or more skills, each with a level: Trainee, Qualified, Expert.                            | High     |
| FR-TEC-002.2 | Skills shall have an optional certification expiry date. An expired certification does not count as a skill.             | Medium   |
| FR-TEC-003.1 | Each technician shall have standard working hours (days of the week and start and end times).                            | High     |
| FR-TEC-003.2 | Coordinators shall record absences (leave, training, sick) with start and end. Absent technicians are not offered.       | High     |
| FR-TEC-003.3 | Each technician shall have a maximum number of open jobs per day (default 6).                                            | Medium   |

### Assignment

::: tip New requirement
`FR-TEC-006` is new in this specification. The BRD describes technician matching in process BP-PR-003 but has no functional requirement for it, so one is added here and must be confirmed in the BRD review.
:::

| ID           | Requirement                                                                                                                                          | Priority |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-TEC-006.1 | The work order shall have an **Assign technician** action that lists suggested technicians.                                                          | High     |
| FR-TEC-006.2 | Technicians shall be listed only if they are Active, have every required skill, and are not absent during the scheduled time.                        | High     |
| FR-TEC-006.3 | The list shall be ranked: same service region first, then fewest jobs that day, then highest skill level.                                            | High     |
| FR-TEC-006.4 | The list shall show, for each technician: region, skill match, jobs that day, and any clash.                                                         | High     |
| FR-TEC-006.5 | A **clash** is another open job overlapping the scheduled time, or a time outside working hours. The coordinator may override a clash with a reason. | High     |
| FR-TEC-006.6 | The system shall record assignment time, so that time from approval to assignment can be measured (BO-002).                                          | High     |
| FR-TEC-006.7 | Reassigning a job shall notify both the previous and the new technician.                                                                             | High     |
| FR-TEC-004.1 | Coordinators shall see a calendar of technicians' jobs by day and week, filterable by region and skill.                                              | High     |
| FR-TEC-005.1 | Technicians shall have "My jobs today" and "My open jobs" lists, usable on the Salesforce mobile app.                                                | High     |

## User journey

### UJ-TEC-001 — Register a technician

| Step | Actor                | Action                                                                                                    | System response                                                         |
| ---- | -------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 1    | Admin                | Clicks **New** on the Technicians tab and chooses the user                                                | Shows the technician form                                               |
| 2    | Admin                | Enters employee ID, mobile, home region, working days, working hours and maximum jobs per day, then saves | Checks that the employee ID is unique (VR-TEC-005)                      |
| 3    | Admin or Ops Manager | Adds skills with level and certification expiry                                                           | An Active technician can now be offered for jobs that need those skills |

### UJ-TEC-002 — Assign a job

| Step | Actor       | Action                                                        | System response                                                                                                         |
| ---- | ----------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 1    | Coordinator | On a Scheduled work order, clicks **Assign technician**       | Lists suitable technicians, ranked by region, then jobs that day, then skill level (FR-TEC-006.2, FR-TEC-006.3)         |
| 2    | Coordinator | Compares region, skill match, jobs today and clashes          | —                                                                                                                       |
| 3    | Coordinator | Clicks **Assign** next to a technician                        | Sets the lead technician, records the assignment time and notifies the technician (NT-TEC-001). Status becomes Assigned |
| 3a   | Coordinator | Or clicks **Assign anyway** next to a technician with a clash | Asks for a reason (VR-TEC-003), then assigns                                                                            |
| 4    | Coordinator | Later reassigns the job to another technician                 | Notifies both technicians (NT-TEC-001, NT-TEC-002)                                                                      |

### UJ-TEC-003 — Record leave

| Step | Actor       | Action                                                                            | System response                                                                                       |
| ---- | ----------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 1    | Coordinator | On the technician page, clicks **New** in Absences and enters type, start and end | Checks the end is after the start (VR-TEC-002). The technician is not offered for jobs in that period |

## Screens and fields

### Technician

| Field            | Type         | Required | Notes                                             |
| ---------------- | ------------ | -------- | ------------------------------------------------- |
| Technician name  | From user    | Yes      |                                                   |
| User             | Lookup       | Yes      | One technician per user                           |
| Employee ID      | Text         | Yes      | Unique                                            |
| Mobile           | Phone        | Yes      |                                                   |
| Home region      | Picklist     | Yes      | Same list as property service region              |
| Status           | Picklist     | Yes      | Active, On leave, Inactive                        |
| Working days     | Multi-select | Yes      | Default Sun–Thu (GCC) or Mon–Fri, set per country |
| Working hours    | Time range   | Yes      | For example 08:00–17:00                           |
| Max jobs per day | Number       | Yes      | Default 6                                         |

### Technician skill

| Field                | Type     | Required | Notes                                     |
| -------------------- | -------- | -------- | ----------------------------------------- |
| Skill                | Picklist | Yes      | Same values as work order required skills |
| Level                | Picklist | Yes      | Trainee, Qualified, Expert                |
| Certification expiry | Date     | No       |                                           |

### Absence

| Field       | Type      | Required | Notes                        |
| ----------- | --------- | -------- | ---------------------------- |
| Type        | Picklist  | Yes      | Leave, Training, Sick, Other |
| Start / End | Date/time | Yes      |                              |

### Assignment screen (custom component)

```text
Assign technician — WO-000456  HVAC · High · Marina Heights Tower · 24 Dec 10:00–12:00
┌──────────────────┬──────────┬─────────────┬────────────┬──────────────────────┐
│ Technician       │ Region   │ Skills      │ Jobs today │ Clash                │
├──────────────────┼──────────┼─────────────┼────────────┼──────────────────────┤
│ Ahmed K.         │ Dubai S. │ HVAC Expert │ 2 / 6      │ —                    │  [Assign]
│ Ravi P.          │ Dubai S. │ HVAC Qual.  │ 4 / 6      │ —                    │  [Assign]
│ Omar S.          │ Dubai N. │ HVAC Expert │ 1 / 6      │ WO-000441 10:30      │  [Assign anyway]
└──────────────────┴──────────┴─────────────┴────────────┴──────────────────────┘
```

## Buttons and actions

| Button or action             | Where                                  | Who sees it                                                                                      | What it does                                             | Rules                                                                   |
| ---------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------- | ----------------------------------------------------------------------- |
| New (technician)             | Technicians tab                        | Admin                                                                                            | Registers a technician                                   | VR-TEC-005                                                              |
| Edit                         | Technician page                        | Ops Manager, Admin                                                                               | Changes status, hours or job limit                       | Can't make a technician Inactive while they have open jobs (VR-TEC-004) |
| New (skill)                  | Technician page, Skills list           | Ops Manager, Admin                                                                               | Adds a skill with level and certification expiry         | —                                                                       |
| New (absence)                | Technician page, Absences list         | Ops Manager, Coordinator, Admin                                                                  | Records leave, training or sickness                      | VR-TEC-002                                                              |
| Assign technician            | Work order page                        | Users with `FO360_Assign_Technician`                                                             | Opens the assignment screen                              | FR-TEC-006.1                                                            |
| Assign / Assign anyway       | Assignment screen                      | Users with `FO360_Assign_Technician`; Assign anyway also needs `FO360_Override_Assignment_Clash` | Assigns the technician                                   | VR-TEC-001, VR-TEC-003                                                  |
| Technician calendar          | Technicians tab                        | Ops Manager, Coordinator, Admin                                                                  | Shows jobs by day and week, filtered by region and skill | FR-TEC-004.1                                                            |
| My jobs today / My open jobs | Salesforce mobile app; Technician home | Technicians                                                                                      | Lists the technician's own jobs                          | FR-TEC-005.1                                                            |

## Validations and messages

| ID         | Rule                                                                    | Message                                                           |
| ---------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------- |
| VR-TEC-001 | Only Active technicians can be assigned.                                | This technician isn't active and can't be assigned.               |
| VR-TEC-002 | Absence end must be after start.                                        | Absence end must be after the start.                              |
| VR-TEC-003 | Overriding a clash requires a reason.                                   | This technician has a clash. Enter a reason to assign anyway.     |
| VR-TEC-004 | A technician cannot be set Inactive while assigned to open work orders. | Reassign this technician's open jobs before making them inactive. |
| VR-TEC-005 | Employee ID must be unique.                                             | Another technician already has this employee ID.                  |

## Notifications

| ID         | When                                 | Who                            | Channel       |
| ---------- | ------------------------------------ | ------------------------------ | ------------- |
| NT-TEC-001 | Job assigned or reassigned           | New technician                 | In-app, email |
| NT-TEC-002 | Job removed by reassignment          | Previous technician            | In-app        |
| NT-TEC-003 | Certification expires within 30 days | Technician, Operations Manager | Email         |

## Acceptance criteria

| ID         | Given                                                          | When                                    | Then                                       |
| ---------- | -------------------------------------------------------------- | --------------------------------------- | ------------------------------------------ |
| AC-TEC-001 | A job needs HVAC; technician A has HVAC, B has only Electrical | The coordinator opens Assign technician | A is listed, B is not                      |
| AC-TEC-002 | Technician A is on leave on the job date                       | The coordinator opens Assign technician | A is not listed                            |
| AC-TEC-003 | Technician A has a job 10:30–11:30; new job is 10:00–12:00     | The coordinator views the list          | A shows a clash; assigning needs a reason  |
| AC-TEC-004 | Two suitable technicians, one in the property's region         | The coordinator views the list          | The same-region technician is ranked first |
| AC-TEC-005 | A job reassigned from A to B                                   | The reassignment is saved               | A and B are both notified                  |

## Open questions

| ID         | Question                                                                                                                               |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| OQ-TEC-001 | Are technicians Salesforce users with their own licence (needed to accept jobs and update status), or records managed by coordinators? |
