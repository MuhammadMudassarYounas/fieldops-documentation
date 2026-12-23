# FieldOps 360 — Documentation

Business and technical documentation for **FieldOps 360**, a Salesforce-based field service and facility maintenance management platform.

The Salesforce application lives in a separate repository: [fieldops-salesforce](https://github.com/MuhammadMudassarYounas/fieldops-salesforce).

## Audiences

- **Business:** clients, business owners, operations managers and project stakeholders.
- **Technical:** Salesforce developers, administrators, architects, QA engineers and DevOps engineers.

## Traceability

Every business requirement has an ID (for example `FR-REQ-002`). That ID is traced to its Salesforce object and field, permission, Flow or Apex class, test case and acceptance criterion.

## Documentation sections

| #   | Section                  | Status      |
| --- | ------------------------ | ----------- |
| 01  | Getting Started          | Planned     |
| 02  | Business Requirements    | In progress |
| 03  | Functional Requirements  | Planned     |
| 04  | User Roles & Permissions | Planned     |
| 05  | Data Architecture        | Planned     |
| 06  | Module Specifications    | Planned     |
| 07  | Salesforce Automation    | Planned     |
| 08  | Apex Development         | Planned     |
| 09  | LWC Development          | Planned     |
| 10  | Reports & Analytics      | Planned     |
| 11  | Integrations             | Planned     |
| 12  | Quality Assurance        | Planned     |
| 13  | DevOps & Deployment      | Planned     |
| 14  | Client Delivery          | Planned     |

## Run the site locally

Requires Node.js 20 or later.

```bash
npm ci               # install dependencies
npm run docs:dev     # start the site at http://localhost:5173/fieldops-documentation/
npm run check        # run every check the pull request will run
```

## Contributing

All changes reach `main` through a pull request. Direct pushes to `main` are blocked.

Each pull request must pass these checks before it can be merged:

| Check                 | What it verifies                                             |
| --------------------- | ------------------------------------------------------------ |
| Formatting (Prettier) | Files follow the shared formatting rules                     |
| Markdown lint         | Markdown follows consistent style rules                      |
| Build docs site       | The website builds and has no broken internal links          |
| PR title format       | The title follows Conventional Commits, e.g. `docs: add BRD` |

## Project rule

No feature is coded until its business requirement, user permissions, data model and acceptance criteria are documented.
