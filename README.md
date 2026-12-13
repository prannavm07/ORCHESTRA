

\# ORCHESTRA



\### Operational Recovery and Configuration-driven

\### Handling of Exceptions through Structured

\### Transactional Robotic Automation



\## Overview



ORCHESTRA is a UiPath-based robotic process

automation project designed to demonstrate

automated energy billing exception investigations

using a simulated account management system.



The project demonstrates operational reliability,

exception management, configuration-driven

automation and controlled recovery mechanisms.



\## Key Features



\- Excel-based transaction ingestion

\- Browser automation using UiPath

\- Modular and reusable XAML workflows

\- Business and application exception handling

\- Controlled retry mechanisms

\- Transaction-level failure isolation

\- Centralised configuration management

\- Configuration validation

\- Account identity and response validation

\- Automated Excel reporting

\- Operational logging and audit timestamps



\## Technology Stack



\- UiPath Studio

\- VB.NET expressions

\- Microsoft Excel

\- HTML

\- CSS

\- JavaScript

\- Python HTTP Server

\- Git and GitHub



\## Project Structure



&#x20;   Orchestra/

&#x20;   ├── Application/

&#x20;   │   ├── index.html

&#x20;   │   ├── style.css

&#x20;   │   └── app.js

&#x20;   ├── Data/

&#x20;   │   ├── Config.xlsx

&#x20;   │   └── UnbilledAccounts.xlsx

&#x20;   ├── Output/

&#x20;   ├── Main.xaml

&#x20;   ├── LoadConfig.xaml

&#x20;   ├── ProcessAccount.xaml

&#x20;   ├── InvestigateAccount.xaml

&#x20;   ├── TestInvestigateAccount.xaml

&#x20;   └── project.json



\## Architecture



Main.xaml orchestrates the automation.



LoadConfig.xaml loads and validates the

centralised configuration.



ProcessAccount.xaml manages transaction

validation, exception handling and retries.



InvestigateAccount.xaml performs browser

automation and extracts account information.



\## Running the Automation



1\. Clone the repository.

2\. Open the project in UiPath Studio.

3\. Restore the required dependencies.

4\. Ensure the Output directory exists.

5\. Open a terminal inside Application.

6\. Start the local web server:



&#x20;      python -m http.server 8765 --bind 127.0.0.1



7\. Open Chrome at http://127.0.0.1:8765/

8\. Review Data/Config.xlsx.

9\. Execute Main.xaml.

10\. Review the generated investigation report.



\## Configuration Management



Configuration is maintained in Data/Config.xlsx.



Supported settings include:



\- Environment

\- ApplicationURL

\- InputFilePath

\- OutputFolder

\- MaxAttempts

\- RetryDelaySeconds

\- HighPriorityDays



\## Exception Handling



Transactions are classified as:



\- SUCCESSFUL

\- BUSINESS\_EXCEPTION

\- APPLICATION\_EXCEPTION



Business exceptions are not retried.



Eligible timeout exceptions are retried

according to the configured retry policy.



Failed transactions are recorded without

assigning unverified investigation results.



\## Operational Controls



\- Bounded retry attempts

\- Transaction state reset

\- Account identity validation

\- Configuration fail-fast validation

\- UTC investigation timestamps

\- Transaction-level operational logs



\## Development Status



Local proof of concept and learning project.



Orchestrator deployment, queue-based transaction

management and unattended execution are planned

future enhancements.



\## Disclaimer



This is an independent demonstration project

using entirely synthetic data and a simulated

energy account management application.



It is not connected to EDF or any other

organisation's production systems.





## Queue-based release candidate

Dispatcher.xaml validates an entire synthetic batch before submitting unique references. Performer.xaml retrieves transactions, reuses ProcessAccount.xaml, records successful output or classified failures in Orchestrator, and exports a per-run report. LoadQueueConfig.xaml supports optional cloud assets while retaining workbook configuration. The original Main.xaml remains available. A 100-item run cap and three-consecutive-application-failure circuit breaker bound processing. Queue status is authoritative.

**Validation status:** source candidate, not yet compiled or executed in Windows Studio; cloud assets, triggers and unattended deployment require local setup and acceptance tests. The local Dispatcher built during training was not present in the remote baseline; this branch provides its replacement.

- [Deployment and asset configuration](docs/DEPLOYMENT.md)
- [Operational runbook](docs/RUNBOOK.md)
- [Acceptance tests](docs/TESTING.md)
- [Portfolio demonstration](docs/DEMO.md)
