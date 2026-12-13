# Portfolio demonstration (5 minutes)

1. Explain the problem: repetitive investigation of unbilled energy accounts using synthetic data. Excel supplies workload; a local mock portal provides account status.
2. Show architecture: Dispatcher validates input and submits unique batch-account references; Orchestrator holds workload; Performer claims items, calls ProcessAccount, which uses InvestigateAccount for browser automation.
3. Show a successful queue item and its output data. Explain that missing meter reading is a valid investigation outcome, not an automation failure.
4. Show a business failure versus an application failure; internal retry policy is bounded and only eligible timeout exceptions are retried. Explain why queue-level retry is disabled.
5. Show logs, per-run reporting, asset controls and circuit breaker. Explain rollback: Git source versus deployed package version versus external config.
6. State what was actually validated, and distinguish local attended execution from planned unattended scheduling. No production integration, real customer data or enterprise deployment claims.

CV wording after successful queue tests: Developed a UiPath RPA proof of concept for synthetic energy billing investigations, integrating browser automation, Orchestrator queues, modular exception handling, configurable retries and operational reporting. Use "designed" rather than "deployed" for untested unattended features.
