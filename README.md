
# Utility Library Testing and CI Automation

[![Unit Tests and Coverage](https://github.com/nirzor-deb-25/utility-library-testing/actions/workflows/ci.yml/badge.svg)](https://github.com/nirzor-deb-25/utility-library-testing/actions)

[![Coverage Status](https://coveralls.io/repos/github/nirzor-deb-25/utility-library-testing/badge.svg?branch=main)](https://coveralls.io/github/nirzor-deb-25/utility-library-testing?branch=main)

## Project Overview

This project was developed as part of the DevOps Engineering
course at LAB University of Applied Sciences.

The objective is to evaluate, test, debug and improve the
reliability of an existing JavaScript utility library through
automated unit testing, regression testing, continuous
integration and code coverage analysis.

## Selected Application

IoT Smart Environmental Monitoring System

The hypothetical application monitors environmental sensor
measurements, including temperature and humidity.

The selected utility functions support:

- Temperature conversion
- Numerical sensor data validation
- Statistical analysis
- Environmental threshold checking
- Bounded dashboard and control values

The actual IoT application is outside the implementation
scope of this assignment.

## Project Objectives

- Analyze and prioritize library functionality.
- Apply the MoSCoW prioritization method.
- Select ten critical utility functions.
- Implement comprehensive automated unit tests.
- Identify and report software defects.
- Correct defective implementations.
- Perform regression testing.
- Automate testing using GitHub Actions.
- Monitor code coverage using Coveralls.

## Technologies and Tools

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | JavaScript runtime |
| npm | Package management |
| Vitest | Unit testing framework |
| V8 | Code coverage analysis |
| Git | Version control |
| GitHub | Repository management |
| GitHub Actions | Continuous integration |
| GitHub Issues | Defect tracking |
| Coveralls | Code coverage reporting |
| VS Code | Development environment |
| PowerShell | Command-line operations |

## Development Environment

- Operating system: Windows
- Node.js: v24.20.0
- npm: v12.0.2
- Vitest: v5.1.2
- Version control: Git

## Selected Functions and Test Cases

| No. | Function | Category | Tests |
|---|---|---|---:|
| 1 | celsiusToFahrenheit() | Conversion | 5 |
| 2 | fahrenheitToCelsius() | Conversion | 5 |
| 3 | isFiniteNumber() | Validation | 13 |
| 4 | inRange() | Validation | 11 |
| 5 | average() | Statistics | 10 |
| 6 | min() | Statistics | 10 |
| 7 | max() | Statistics | 10 |
| 8 | sum() | Statistics | 10 |
| 9 | clamp() | Range | 16 |
| 10 | between() | Range | 16 |
| | Total | | 106 |

## Testing Methodology

The testing approach includes:

- Functional unit testing
- Boundary value analysis
- Positive and negative test cases
- Decimal and floating-point measurements
- Empty-array testing
- Single-element and multiple-element arrays
- Exceptional numerical inputs
- Parameterized testing
- Regression testing

The test cases were designed according to the documented
function behavior and the requirements of the proposed
application.

Application-specific empty-array behavior and ordered-range
assumptions are explicitly documented.

## Repository Structure

```text
utility-library-testing/
|
|-- .github/
|   `-- workflows/
|       `-- ci.yml
|
|-- src/
|   |-- arrays/
|   |-- collections/
|   |-- conversion/
|   |-- dates/
|   |-- logic/
|   |-- math/
|   |-- misc/
|   |-- objects/
|   |-- strings/
|   `-- validation/
|
|-- tests/
|   |-- temperatureUtils.test.js
|   |-- numberValidationUtils.test.js
|   |-- statisticsUtils.test.js
|   `-- rangeUtils.test.js
|
|-- docs/
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- vitest.config.js
|-- LICENSE
`-- README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/nirzor-deb-25/utility-library-testing.git
```

Navigate to the project directory:

```bash
cd utility-library-testing
```

Install dependencies:

```bash
npm ci
```

## Running Unit Tests

Execute the complete unit test suite:

```bash
npm test
```

Run individual test files:

```bash
npm test -- tests/temperatureUtils.test.js
npm test -- tests/numberValidationUtils.test.js
npm test -- tests/statisticsUtils.test.js
npm test -- tests/rangeUtils.test.js
```

## Code Coverage

Generate the coverage report:

```bash
npm run coverage
```

Open the HTML coverage report on Windows:

```powershell
Start-Process .\coverage\index.html
```

## Final Unit Test Results

| Test file | Passed | Failed |
|---|---:|---:|
| temperatureUtils.test.js | 10 | 0 |
| numberValidationUtils.test.js | 24 | 0 |
| statisticsUtils.test.js | 40 | 0 |
| rangeUtils.test.js | 32 | 0 |
| Total | 106 | 0 |

All four test files passed successfully in the verified
GitHub Actions execution.

Test success rate: 100%

## Final Code Coverage Results

| Source file | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|
| temperatureUtils.js | 50% | 100% | 50% | 50% |
| numberValidationUtils.js | 50% | 50% | 50% | 50% |
| statisticsUtils.js | 100% | 100% | 100% | 100% |
| rangeUtils.js | 75% | 100% | 50% | 66.66% |
| Entire library | 4.61% | 21.05% | 5.64% | 3.96% |

### Coveralls Results

- Aggregate coverage: 5.865%
- Branch coverage: 21.05%
- Covered branches: 8 of 38
- Line coverage: 3.96%
- Covered relevant lines: 12 of 303
- New or added line coverage in the final fix build: 100%
- Coverage badge: 6%

The overall library coverage is limited because the assignment
focuses on ten selected utility functions rather than every
function in the 47-file library.

A 100% test pass rate does not mean that the entire library
has 100% code coverage.

## Defect Identification and Resolution

| Issue | Description | Status |
|---|---|---|
| [#1](https://github.com/nirzor-deb-25/utility-library-testing/issues/1) | Incorrect minimum calculation | Resolved |
| [#2](https://github.com/nirzor-deb-25/utility-library-testing/issues/2) | Empty-array handling | Resolved |
| [#3](https://github.com/nirzor-deb-25/utility-library-testing/issues/3) | Incorrect clamping boundaries | Resolved |
| [#4](https://github.com/nirzor-deb-25/utility-library-testing/issues/4) | Incorrect inclusive range checking | Resolved |

### Implemented Corrections

1. Corrected the minimum-value calculation by using the
   spread operator with Math.min().

2. Added an initial accumulator to sum() and documented
   application-specific empty-array behavior.

3. Corrected the reversed boundary return values in clamp().

4. Replaced exclusive comparison operators with inclusive
   comparison operators in between().

All four reported issues were addressed, and the complete
automated regression test suite passed.

## Continuous Integration

GitHub Actions automatically executes the testing workflow
when configured repository events occur.

The workflow performs the following operations:

1. Checks out the repository.
2. Configures the Node.js environment.
3. Installs project dependencies.
4. Executes unit tests.
5. Generates code coverage reports.
6. Uploads coverage results to Coveralls.

## Testing Scope and Limitations

This project deliberately focuses on ten selected functions
that support the proposed IoT application.

Other utility functions remain outside the selected unit
testing scope.

The randomInt() and randomFloat() functions were not modified
or tested because they are not required by the proposed
application.

The successful test results demonstrate the behavior covered
by the implemented test cases. They do not establish that the
entire utility library is production-ready.

## Project Links

- [GitHub Repository](https://github.com/nirzor-deb-25/utility-library-testing)
- [GitHub Actions](https://github.com/nirzor-deb-25/utility-library-testing/actions)
- [GitHub Issues](https://github.com/nirzor-deb-25/utility-library-testing/issues)
- [Coveralls Dashboard](https://coveralls.io/github/nirzor-deb-25/utility-library-testing)

## Author

**Nirzor Deb Opi**

Bachelor of Engineering in Industrial Information Technology

LAB University of Applied Sciences, Finland

Course: DevOps Engineering

## License

The original utility library license is retained in the
LICENSE file.
