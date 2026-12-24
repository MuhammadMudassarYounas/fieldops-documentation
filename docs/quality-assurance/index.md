# 12 Quality Assurance

::: info Status: In progress
The traceability matrix covers the modules built so far: Customers and Properties. UAT test plans come later.
:::

This section shows how each requirement is proven. It follows the [traceability chain](/getting-started/requirement-ids#traceability-chain):

```text
FR-xxx-nnn → FR-xxx-nnn.n → Object / Field → Permission → Flow / Apex → Test case TC-xxx-nnn → Acceptance result
```

## Pages

| Page                                                          | What it holds                                                                                       |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [Traceability matrix](/quality-assurance/traceability-matrix) | One test case per requirement or rule, with its Salesforce build, its automated test and its result |
| [Access test cases](/permissions/access-tests)                | Security tests by persona (TC-SEC)                                                                  |

## Test levels

| Level                 | Tool                                 | Runs                                                               | Proves                                                          |
| --------------------- | ------------------------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------- |
| Apex tests            | Salesforce Apex test framework       | On every pull request, in a validate deploy to the development org | Business rules, validations, permissions and bulk processing    |
| Component tests       | Jest (`sfdx-lwc-jest`)               | On every pull request and on every commit                          | Lightning Web Component behaviour                               |
| Static analysis       | Salesforce Code Analyzer, ESLint     | On every pull request                                              | Code quality and security rules                                 |
| Manual tests          | A tester, as the listed persona      | Before UAT, in the development org                                 | Screen behaviour that automated tests cannot reach              |
| User acceptance (UAT) | Business users, as the real personas | Before each release                                                | The acceptance criteria (AC) in each module's requirements page |

A pull request cannot be merged until the Apex tests, component tests and static analysis pass. See [DevOps & Deployment](/devops/).

## Two separate results

Each test case records two results, because they answer different questions:

- **Test result:** does the build do what the requirement says? The project team gets this from automated tests, or from a manual test.
- **Acceptance:** does the business agree it meets the need? Business users give this in UAT. Until UAT runs, every acceptance result is **Pending**.
