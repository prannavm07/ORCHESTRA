# Deployment and final acceptance

Status: source candidate; Windows Studio compilation and live queue tests required before merge. No change has been deployed to Orchestrator by this PR.

## Fast path (existing local machine)
1. Save/close Studio. Preserve local Dispatcher and any uncommitted work: commit it to your current local feature branch or copy the project outside the repo. Do not reset or overwrite it.
2. Fetch origin, switch to a new local tracking branch for feature/orchestra-finalisation, open project.json in Studio. Restore dependencies; validate project. If Studio does not recognise Dispatcher/Performer as entry points, right-click each and enable entry point; leave Main unchanged.
3. Confirm the current Windows user's %LOCALAPPDATA%\ORCHESTRA-Runtime contains Application, Data and Output, with the original ten synthetic accounts. Start server from Application: python -m http.server 8765 --bind 127.0.0.1. Test DEMO002 in Chrome. Use the same Orchestrator folder as the existing queue.
4. Keep queue auto retries off and unique references on. Existing BATCH001 New items are ready; DO NOT dispatch BATCH001 again. Run Performer.xaml in Studio. Expect ten successful items, no failures, 3 High, 2 Medium, 5 Further Checks; inspect Output Data and runtime Output/Queue_Investigation_*.xlsx. A second run should process zero items.
5. Test cases in TESTING.md. Restore runtime data after tests.
6. Optional cloud settings: in queue folder create the assets below, then append a Name/Value row UseOrchestratorAssets / True to runtime Config.xlsx Settings sheet (not repository template). Missing assets fail startup rather than silently reverting. Default is local configuration. Changes take effect next job, not mid-job.

| Asset | Type | Value |
|---|---|---|
| ORCHESTRA_EnableProcessing | Boolean | True |
| ORCHESTRA_QueueName | Text | ORCHESTRA_Billing_Queue |
| ORCHESTRA_MaxAttempts | Integer | 3 |
| ORCHESTRA_RetryDelaySeconds | Integer | 2 |
| ORCHESTRA_HighPriorityDays | Integer | 90 |

Optional workbook keys: BatchID (default BATCH001; assign a new stable identifier for each new workload), QueueName, EnableProcessing (True/False), UseOrchestratorAssets. The existing ApplicationURL must remain http://127.0.0.1:8765/ because the browser target is bound to the local demo portal. No credential asset is required: the demo has no login. For a future authenticated system use Get Credential, SecureString password, least privilege and no logging of secrets.

## Publish and schedule only after validation
Publish with a new version greater than the highest actually published (the repository log mentions 1.0.3; confirm in Orchestrator). Retain the original Main process. In an eligible shared folder deploy two processes from the package using Dispatcher.xaml and Performer.xaml entry points. If your feed or Studio version does not expose multiple entry points, publish separate projects with their corresponding main workflows rather than changing the baseline.
Configure a Windows unattended runtime with an eligible licence, machine template, robot identity, folder permissions and Chrome extension. Copy runtime data under the executing identity's LocalApplicationData and host the demo portal on that machine. Ensure the machine/session supports browser interaction. Cloud serverless is not a substitute for this local Windows environment.
Run both processes manually on the intended runtime before scheduling. Queue trigger: target Performer, same folder/queue, one concurrent job initially; enable only after attended and unattended tests pass. Time trigger: optional Dispatcher schedule, with a distinct governed BatchID and input per run; do not enable recurring dispatch against a fixed batch. Use Europe/London time zone if available. Verify job/transaction logs and no duplicate execution. Leave triggers disabled if licence/runtime unavailable.
Rollback: disable triggers; wait for/stop jobs according to impact, reconcile In Progress items; select previous verified package version, restore compatible external config separately, run smoke test. Never delete queue items to conceal errors.

## References
- https://docs.uipath.com/activities/other/latest/workflow/get-transaction-item
- https://docs.uipath.com/activities/other/latest/workflow/set-transaction-status
- https://docs.uipath.com/activities/other/latest/workflow/get-asset
- https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-triggers
