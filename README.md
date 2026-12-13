# ORCHESTRA

**Operational Recovery and Configuration-driven Handling of Exceptions through Structured Transactional Robotic Automation**

*An independent UiPath RPA portfolio project focused on automation reliability, transaction management and operational support.*

## Overview

ORCHESTRA automates the investigation of unbilled energy accounts using a simulated Energy Account Management System (EAMS). It combines browser automation, structured transaction processing and centralised operational controls to demonstrate how an automation can be developed, deployed, monitored and recovered.

The project is designed around a practical operational challenge: identifying billing exceptions consistently, prioritising investigations and isolating failures without unnecessarily interrupting the remaining workload.

All account records are synthetic. No production systems or customer data are used.

## Key capabilities

| Capability | Implementation |
| --- | --- |
| Transaction management | Orchestrator queues, unique batch-account references and Dispatcher–Performer architecture |
| Browser automation | Automated account lookup, identity verification and meter-reading extraction |
| Exception handling | Business and application exception classification, transaction isolation and bounded timeout retries |
| Configuration management | Validated external Excel configuration and optional Orchestrator Assets |
| Operational resilience | Processing enable/disable control, circuit breaker and per-run transaction limit |
| Monitoring and reporting | Structured logs, queue output data, UTC timestamps and Excel investigation reports |
| Release management | Git version control, published packages and documented rollback procedures |

## Architecture

```mermaid
flowchart TD
    A["Excel input: synthetic accounts"] --> D["Dispatcher.xaml"]
    D --> Q["Orchestrator queue"]
    Q --> P["Performer.xaml"]
    P --> T["ProcessAccount.xaml"]
    T --> B["InvestigateAccount.xaml"]
    B <--> S["Simulated EAMS portal"]
    T --> P
    P --> O["Queue outcome and output data"]
    P --> R["Excel run report"]
    C["External configuration workbook"] --> L["LoadConfig.xaml"]
    L --> K["LoadQueueConfig.xaml"]
    X["Optional Orchestrator Assets"] --> K
    K --> D
    K --> P
```

The Dispatcher validates the input batch before creating individual queue items. Each transaction uses a reference such as `BATCH001-DEMO002`. The Performer claims available transactions, invokes the existing account investigation workflow, calculates the business outcome and records the final status in Orchestrator.

The original Excel-driven `Main.xaml` workflow is retained as an independent execution path.

## Workflow responsibilities

| Workflow | Responsibility |
| --- | --- |
| `Main.xaml` | Original end-to-end Excel-driven investigation |
| `Dispatcher.xaml` | Input validation, batch preparation and queue submission |
| `Performer.xaml` | Queue retrieval, investigation, exception classification and reporting |
| `LoadConfig.xaml` | Load and validate external runtime configuration |
| `LoadQueueConfig.xaml` | Apply optional Orchestrator Asset settings and queue configuration |
| `ProcessAccount.xaml` | Account validation, retry policy and transaction-level exception handling |
| `InvestigateAccount.xaml` | Browser interaction and account information extraction |
| `TestInvestigateAccount.xaml` | Isolated workflow testing |

## Business logic

| Portal result | Days unbilled | Investigation priority |
| --- | --- | --- |
| Meter reading missing | At or above configured threshold (default: 90) | High |
| Meter reading missing | Below configured threshold | Medium |
| Meter reading available | Any | Further Checks |
| Investigation failed | Any | Not Assessed |

A missing meter reading is a valid business finding, not an automation failure.

The ten-account sample dataset has an expected baseline of **3 High, 2 Medium and 5 Further Checks** when all investigations succeed. These are expected test outcomes, not a measured production performance claim.

## Exception management and operational controls

| Control | Behaviour |
| --- | --- |
| Business exception | Invalid transaction input or missing account; no automatic internal retry |
| Application exception | Unexpected application response or technical failure |
| Retry policy | Eligible timeout failures are retried, up to the configured number of attempts (default: 3) |
| Queue retries | Disabled for the initial design to avoid multiplying internal retry attempts |
| Circuit breaker | Stops claiming new items and faults the job after 3 consecutive application failures |
| Processing limit | Maximum 100 transactions per Performer execution |
| Processing switch | Evaluated at startup; prevents new processing when disabled |
| Data integrity | Transaction state is reset between accounts; failed investigations are not assigned unverified results |

Orchestrator is the authoritative source of transaction outcomes. Excel reports supplement operational monitoring and are generated per run; they are not a complete historical reconciliation.

## Technology stack

| Layer | Technology |
| --- | --- |
| Automation | UiPath Studio, Windows XAML workflows, VB.NET expressions |
| Orchestration | UiPath Automation Cloud / Orchestrator — queues, assets, jobs and packages |
| Data | Microsoft Excel, DataTables, dictionaries |
| Simulated application | HTML, CSS, JavaScript, Google Chrome |
| Local hosting | Python HTTP server |
| Version control | Git and GitHub |

## Project structure

```text
ORCHESTRA/
├── Application/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── Data/
│   ├── Config.xlsx
│   └── UnbilledAccounts.xlsx
├── Output/
├── docs/
│   ├── DEPLOYMENT.md
│   ├── RUNBOOK.md
│   ├── TESTING.md
│   └── DEMO.md
├── Main.xaml
├── Dispatcher.xaml
├── Performer.xaml
├── LoadConfig.xaml
├── LoadQueueConfig.xaml
├── ProcessAccount.xaml
├── InvestigateAccount.xaml
├── TestInvestigateAccount.xaml
├── entry-points.json
└── project.json
```

## Getting started

### Prerequisites

- Windows with UiPath Studio and the project dependencies restored.
- Google Chrome with the UiPath browser extension.
- Python 3 for hosting the simulated portal.
- A connected UiPath Orchestrator environment with appropriate queue and transaction permissions for queue-based execution.

### 1. Prepare the runtime

Clone the repository and open a Command Prompt in its root directory. Create a separate runtime directory for the application, input files and generated reports.

```cmd
mkdir "%LOCALAPPDATA%\ORCHESTRA-Runtime\Application"
mkdir "%LOCALAPPDATA%\ORCHESTRA-Runtime\Data"
mkdir "%LOCALAPPDATA%\ORCHESTRA-Runtime\Output"
xcopy "Application\*" "%LOCALAPPDATA%\ORCHESTRA-Runtime\Application\" /E /I
xcopy "Data\*" "%LOCALAPPDATA%\ORCHESTRA-Runtime\Data\" /E /I
```

For an existing installation, preserve any runtime configuration and input files before copying the templates.

### 2. Start the local application

```cmd
cd /d "%LOCALAPPDATA%\ORCHESTRA-Runtime\Application"
python -m http.server 8765 --bind 127.0.0.1
```

Keep the server running. Open Chrome at [http://127.0.0.1:8765/](http://127.0.0.1:8765/) and verify a synthetic account lookup.

### 3. Configure Orchestrator

Create `ORCHESTRA_Billing_Queue` in the folder used by the Robot. Enable unique references and disable automatic queue retries for the initial configuration.

### 4. Execute and monitor

Open `project.json` in UiPath Studio, restore dependencies and validate the project.

- **Queue mode:** Set a new, stable `BatchID` in the runtime configuration for each new workload. Run `Dispatcher.xaml` once, then `Performer.xaml`. If the queue already contains the intended workload, skip the Dispatcher.
- **Local mode:** Run `Main.xaml` for the original Excel-based investigation, without queue processing.

Review transaction outcomes in Orchestrator and generated reports in `%LOCALAPPDATA%\ORCHESTRA-Runtime\Output`.

## Configuration management

The runtime configuration is stored in the `Settings` worksheet of `Config.xlsx`, with Name, Value and Description columns.

| Setting | Example value |
| --- | --- |
| Environment | DEV |
| ApplicationURL | http://127.0.0.1:8765/ |
| InputFilePath | Data\UnbilledAccounts.xlsx |
| OutputFolder | Output |
| MaxAttempts | 3 |
| RetryDelaySeconds | 2 |
| HighPriorityDays | 90 |
| BatchID (optional) | BATCH001 |
| QueueName (optional) | ORCHESTRA_Billing_Queue |
| EnableProcessing (optional) | True |
| UseOrchestratorAssets (optional) | False |

When `UseOrchestratorAssets` is enabled, the queue workflows retrieve the following settings from Orchestrator:

| Asset | Type | Example |
| --- | --- | --- |
| ORCHESTRA_EnableProcessing | Boolean | True |
| ORCHESTRA_QueueName | Text | ORCHESTRA_Billing_Queue |
| ORCHESTRA_MaxAttempts | Integer | 3 |
| ORCHESTRA_RetryDelaySeconds | Integer | 2 |
| ORCHESTRA_HighPriorityDays | Integer | 90 |

Cloud configuration is optional; missing required assets cause startup failure when enabled. Changes apply on the next execution.

## Operational monitoring and recovery

The operational workflow is designed to support transaction monitoring, job-log investigation, exception triage, configuration changes and controlled recovery.

- Inspect queue references, processing status and output data in Orchestrator.
- Correlate failed transactions with logs and investigate the underlying application or business issue.
- Reconcile interrupted or partially dispatched batches before retrying.
- Disable scheduled execution before disruptive recovery and restore a known compatible package and configuration when rolling back.

See the operational runbook for the full support procedure.

## Documentation

| Document | Purpose |
| --- | --- |
| [Deployment guide](docs/DEPLOYMENT.md) | Runtime preparation, assets, publishing and trigger setup |
| [Operational runbook](docs/RUNBOOK.md) | Monitoring, incident classification, recovery and escalation |
| [Acceptance test plan](docs/TESTING.md) | Baseline, failure scenarios, safeguards and release validation |
| [Portfolio demonstration](docs/DEMO.md) | Architecture and operational walkthrough |

## Project status and limitations

ORCHESTRA is a queue-enabled RPA proof of concept. Dispatcher submission to Orchestrator has been demonstrated, and the Performer has reached the report-export stage during local testing. A reporting-path correction is included in the current source. Full post-fix acceptance results and live deployment evidence should be verified in the target environment.

The repository implements queue processing, optional asset-backed configuration, reporting and operational safeguards. Automated triggers, separate process deployments where supported, and unattended Windows execution remain deployment-dependent extensions. Dispatcher submission is not atomic or automatically restart-safe.

## Disclaimer

This is an independent educational and portfolio project using fictional account records and a simulated application. It is not an EDF product, is not connected to EDF or any other organisation's production systems, and does not process real customer information.
