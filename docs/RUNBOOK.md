# ORCHESTRA operational runbook

Scope: synthetic billing investigations, single Windows robot initially. No EDF systems or customer data. Queue records are authoritative; per-run Excel is supplemental, not a complete historical reconciliation.

## Start of shift
Check queue backlog/age, In Progress and failed items, robot connection, runtime path, portal availability, recent job duration and deployed version. Check EnableProcessing before initiating work. Do not run overlapping Dispatcher jobs for the same batch.
Suggested demo thresholds (not contractual SLAs): alert on any faulted job, any stranded transaction, three consecutive application failures (automatic circuit breaker), or New backlog older than 30 minutes. Record observation time and batch/ref.

## Triage
| Signal | Likely cause | Action |
|---|---|---|
| Pending job | Licence, machine or account unavailable | Check runtime allocation, folder permissions, machine and session |
| Faulted startup | Missing workbook, bad config, asset inaccessible | Restore dependency, validate and rerun |
| Business exception | Missing account or malformed queue fields | Verify source; correct input under a new approved reference; do not blindly retry |
| Application exception | Portal response, selector, network or runtime issue | Inspect logs and reproduce locally; fix root cause before controlled retry |
| Three consecutive application failures | Shared service incident | Stop new claims (automatic), disable trigger, check portal/robot, recover |
| In Progress after job failure | Interrupted or ambiguous status write | Inspect item and job history; do not assume failure/success or duplicate blindly |
| Duplicate reference | Batch already dispatched or partial dispatch | Reconcile existing refs; submit only genuinely missing rows with same batch, never generate a new batch just to bypass deduplication |
| Excel export failure | Output permission/lock/storage | Queue statuses remain authoritative; export transactions from Orchestrator if needed |

## Incident record
Record UTC timestamp, incident ID, environment, process/package version, machine (redact for portfolio), job ID, queue reference, error category, impact, actions, owner, resolution and post-recovery verification. Never include credentials or personal/customer data.

## Recovery and monitoring
Disable triggers before disruptive recovery. Asset EnableProcessing is evaluated at startup, not a live stop switch. Do not retry a status write after ambiguous network failure without checking Orchestrator. Auto retry off; ProcessAccount owns bounded TimeoutException retries. Only retry corrected failed work via approved Orchestrator recovery controls or a documented replacement item. A job can succeed while transactions fail. Track successful/(successful+failed) for terminal transactions; business and application exception rates separately; backlog and oldest New item; retry recovery from attempt logs; duration and throughput. Avoid counting repeated retries as unique business accounts. Export filtered batch transactions from Orchestrator for reconciliation. Resume only after smoke test, backlog reconciliation and documented approval.

Known limitations: Dispatcher prevalidates entire input but queue submission is not atomic or automatically restart-safe. Performer caps a run at 100 items, halts after three consecutive application exceptions, and cannot guarantee an atomic queue-status/Excel-report write. No production SLA, credential handling, unattended runtime or trigger execution has been demonstrated by this source change.
