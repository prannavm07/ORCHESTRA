# Acceptance tests — record actual results locally

All tests below are planned, not claimed passed. Preserve original input workbook and app.js before modifying either. Use a disposable synthetic queue or unique test batches and do not delete historical items.

| Test | Steps | Expected |
|---|---|---|
| Studio validation | Open project, restore pinned dependencies, Validate Project | No errors; Main unchanged |
| Baseline | Run Performer against existing BATCH001 New items | 10 successful, 0 failed; 3 High, 2 Medium, 5 Further Checks |
| Empty queue | Run again | Zero processed; no new report |
| Missing account | Dispatch new batch with DEMO999 | Failed Business, reason account not found; subsequent work continues |
| Bad portal response | Set DEMO005 runtime meterReading to UNKNOWN, refresh browser, dispatch unique batch | Failed Application; Not Assessed |
| Malformed item | Add item manually with missing required field and distinct ref | Failed Business |
| Circuit breaker | Three distinct invalid-portal-response accounts consecutively, followed by valid account | First three Failed Application; remaining New; job faulted |
| Duplicate input | Repeat an account row in workbook, use unused batch | Dispatcher fails before first submit |
| Duplicate ref | Rerun already submitted batch | Orchestrator rejects duplicate, no duplicate created; reconcile partial batch |
| Missing config | Temporarily rename runtime Config.xlsx | Startup fault before claim |
| Asset switch | Create assets, enable UseOrchestratorAssets, set EnableProcessing False | No queue work claimed/submitted; restore True |
| Missing asset | Enable cloud config with missing asset | Startup fault, no queue work claimed |
| Report | Open Queue_Investigation_*.xlsx | Reference, batch, status, result, timestamp and error; no unverified reading on failure |
| Deployment | Publish new version, run both entry points with intended runtime | Record job IDs, package version, actual outcomes |
| Recovery | Restore known package/config, reconcile queue, smoke test | Verified stable run |

Capture actual pass/fail, date, job IDs, redacted screenshots and defect notes; do not claim an unexecuted test passed. Restore original portal and input before final demonstration.
