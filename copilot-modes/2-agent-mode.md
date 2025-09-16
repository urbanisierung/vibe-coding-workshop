# Copilot Agent Mode

Agent Mode lets Copilot act as an autonomous helper that can read files, plan steps, edit code, run commands, and iterate until a defined goal is satisfied (within sandboxed permissions). Treat it like a junior engineer who thrives with a clear objective + acceptance criteria.

## When to Use

- Multi-step tasks (scaffold -> implement -> test -> refine).
- Cross-file refactors / feature implementation.
- Data pipeline or build/test automation.
- Exploratory improvements requiring feedback loops.

## Strengths

- Orchestrates reading, planning, editing, running.
- Maintains a task checklist & progress.
- Can produce artifacts + validation (tests, build runs).

## Limitations

- Requires precise goals to avoid scope drift.
- May need guardrails (for performance-sensitive ops).
- Not for ambiguous brainstorming (use Ask first).

## Core Prompt Ingredients

1. Objective: single sentence.
2. Context: relevant files / architecture summary.
3. Acceptance Criteria: bullet list (measurable).
4. Constraints: performance, libraries, versions.
5. Deliverables: code, tests, docs, scripts.
6. Non-Goals: reduce drift.

Template:
"You are acting in Agent Mode. Objective: <goal>. Context: <existing state>. Acceptance Criteria: <bullets>. Constraints: <bullets>. Non-Goals: <bullets>. Produce: <artifacts>. Begin by outlining a plan; wait for my approval before applying edits."

---

## Per-Language Multi-Step Example Prompts

Each set: Simple (small automation), Advanced (multi-file feature), Very Complex (mini system / framework piece).

### TypeScript

Simple:
"Goal: Add a script `scripts/validate-env.ts` that ensures required environment variables (DB_URL, API_KEY) are set; exits non-zero with a helpful message. Acceptance: (1) Node >=18 only core modules, (2) Provide usage docs in README section, (3) Include unit test mocking process.env. Plan then implement."

Advanced:
"Goal: Introduce a lightweight plugin system. Context: current `src/handlers` folder with individual functions (list them). Acceptance: (1) Define `Plugin` interface with name, init(), apply(event). (2) Auto-load plugins from `src/plugins`. (3) Provide example plugin adding request timing. (4) Update existing handler to use plugin pipeline. (5) Add tests demonstrating two plugins order. Non-Goal: persistence. Plan first."

Very Complex:
"Objective: Implement a small event-sourced in-memory store with: append-only log, projection builder, snapshotting after N events, and a replay CLI. Acceptance: (1) Typesafe Event union. (2) Projector interface. (3) Snapshot load fallback. (4) CLI command `yarn replay <limit>` prints state summary. (5) Jest tests for append + replay + snapshot. Constraints: no external deps beyond chalk (optional). Begin with architecture plan."

### Bash

Simple:
"Objective: Create a `tools/lint-all.sh` orchestrator that: runs shellcheck on scripts/, runs eslint on js/, and prints a combined summary with ANSI colors. Acceptance: exit code 0 only if all pass; detect missing tools and print install hints."

Advanced:
"Objective: Add a backup rotation utility `ops/rotate_backups.sh`. Acceptance: (1) Keep last 7 daily, 4 weekly (Sundays), 6 monthly (first day). (2) Dry-run mode. (3) Log decisions to stderr. (4) POSIX compatible. Provide tests via a temporary directory simulation. Plan then implement."

Very Complex:
"Objective: Provision a reproducible dev bootstrap script `bootstrap.sh` that: detects OS (Linux/macOS), installs required CLIs (git, node, go) if missing, configures a local `.env` from template, and verifies versions. Acceptance: idempotent, supports --check-only, logs steps with timestamps. Constraints: no curl | bash remote execution; use package managers safely."

### Java

Simple:
"Objective: Add a utility test class for asserting BigDecimal approximate equality with tolerance. Acceptance: (1) Static method assertApproximately(BigDecimal expected, BigDecimal actual, BigDecimal tolerance). (2) JUnit 5 tests. (3) Javadoc."

Advanced:
"Objective: Introduce a module-local caching layer for a service method. Context: Service X currently calls a slow repository each time. Acceptance: (1) Implement small LRU (capacity 100) using LinkedHashMap. (2) Expose metrics: hits, misses, evictions. (3) Thread-safe via synchronized or ReadWriteLock. (4) Add tests for eviction order. Non-goal: distributed cache."

Very Complex:
"Objective: Implement a mini DSL parser (expressions: numbers, +, -, \*, /, parentheses) building an AST and evaluator with constant folding. Acceptance: (1) Lexer + recursive descent parser. (2) Nodes implement interface Expression with evaluate(). (3) Folding merges numeric subtrees. (4) Tests for precedence & folding. (5) Benchmark harness (JMH placeholder if actual plugin absent). Provide design first."

### Go

Simple:
"Objective: Add a CLI `cmd/health` that pings an HTTP endpoint and returns JSON {status, latency_ms}. Acceptance: (1) Timeout 2s, (2) Non-200 -> status=unhealthy, (3) Unit test with httptest server."

Advanced:
"Objective: Introduce a config loader with layered precedence: defaults < YAML file < env vars < CLI flags. Acceptance: (1) Provide struct with fields (Port, DBURL, LogLevel). (2) Validation (Port range, LogLevel enum). (3) Tests for precedence merging. Constraint: standard library only (no Viper)."

Very Complex:
"Objective: Build a concurrent task scheduler: schedule functions with cron-like expressions (minute hour \* \* \*), support cancellation, persistence of last run timestamps to disk (JSON), and graceful shutdown. Acceptance: (1) Parser for minimal cron subset, (2) Runner with worker pool size configurable, (3) Test covering missed schedule catch-up logic, (4) Logging interface injection. Plan then implement."

---

## Data Aggregation Project (Agent Mode)

Multi-step workflow using `data/sales_data.csv`.

Example Prompt:
"You are in Agent Mode. Objective: Create a data aggregation tool that reads data/sales_data.csv and produces sales_summary.json. Acceptance Criteria: (1) Implement TypeScript script `scripts/aggregate-sales.ts` streaming the CSV, (2) Compute per-region revenue, per-product (units, revenue), top product, grand totals, (3) Validate numeric fields; skip malformed rows counting them, (4) Add a Jest test with a tiny inline CSV fixture, (5) Update README with usage section. Constraints: Node 18+, no external deps. Non-Goals: parallelization. Deliverables: code + test + README update. Plan steps, then execute with diffs; run tests before final."

Escalation Variant:
"After completing the TypeScript tool, add a Go version under cmd/aggregate with mirrored functionality + basic benchmark comparing aggregate time for dataset >= 5k rows (generate synthetic data)."

---

## Managing Scope & Iteration

- Start with plan approval loop if risk of misinterpretation.
- Commit small, verifiable increments (aggregate, then tests, then docs).
- After each run: verify build/test; adjust.

## Risk Mitigation Techniques

- Add Non-Goals explicitly.
- Cap runtime / memory ("Do not load entire file into memory").
- Require summary after each major step.

## Validation Checklist (Agent Mode)

- Did the agent run tests/build?
- Are acceptance criteria each satisfied?
- Are new files documented?
- Is there a follow-up optimization list?

## Follow-Up Prompt Examples

- "List two potential performance improvements not yet implemented."
- "Generate quickstart instructions extracted from code comments."
- "Add a dry-run flag; show diff only of changes required."

---

End of Agent Mode Guide.
