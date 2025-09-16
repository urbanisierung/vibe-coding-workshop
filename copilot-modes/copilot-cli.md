# Copilot CLI

The Copilot CLI brings AI assistance directly into your terminal workflows: it can propose, explain, refine, and safely evolve shell / DevOps / infra command sequences before you run them. Think of it as an interactive command strategist that helps you get from an outcome description to audited, parameterized commands.

## Official Documentation & Resources

- Docs (Overview): https://docs.github.com/en/copilot/github-copilot-in-the-cli
- Install & Auth: https://docs.github.com/en/copilot/github-copilot-in-the-cli/installing-github-copilot-in-the-cli
- Modes & Commands Reference: https://docs.github.com/en/copilot/github-copilot-in-the-cli/using-github-copilot-in-the-cli
- Product FAQ: https://docs.github.com/en/copilot/github-copilot-in-the-cli/about-github-copilot-in-the-cli

---

## When to Use

- You know the operational goal but not the exact flags or safest sequence (kubectl, git, ssh, tsh, docker, terraform, etc.).
- You need a parameterized script draft with idempotency / dry-run safeguards.
- You want to translate natural language into shell pipelines with commentary.
- You’re exploring multi-step remediation / diagnostic checklists.
- You want explanation (“What does this git rebase command do step-by-step?”) before executing.

## Strengths

- Rapid iteration: describe desired state, refine until commands are precise.
- Can expand terse goals into auditable, commented command blocks.
- Useful for synthesizing complex flag combinations & safety guards.
- Encourages pre-execution review (reduce copy/paste mistakes).

## Limitations

- It will not automatically apply infrastructure changes (you still choose to run).
- Ambient state (cluster context, current branch, ssh config) must be stated if relevant.
- Hidden constraints (e.g., required versions, restricted namespaces) need explicit mention.
- Not a replacement for reading destructive command docs—always double-check irreversible ops (e.g., force-push, kubectl delete).

---

## Prompt Patterns

Combine: Objective + Context + Constraints + Safety + Output Shape.

Pattern Examples:

1. “Objective: <goal>. Context: <env details>. Constraints: <versions / no destructive>. Produce: commented command block + brief risk notes.”
2. “Convert this prose runbook into a single bash function with defensive checks; annotate each step.”
3. “I have command X; explain each flag; suggest safer alternative if exists.”
4. “Generate an idempotent script to ensure resource Y exists; skip creation if present; dry-run flag.”

Output Shape Hints:

- “Return only commands (no prose).”
- “Provide a Markdown table summarizing each command’s purpose.”
- “Include a final recap with risk rating (low/med/high).”

Safety Add-ons:

- Demand explicit confirmation placeholders: `# (review below)`, `read -p "Proceed? (y/N)" ans && ...`.
- Use dry-run / `--server-side --dry-run=client` / `--diff` / `--no-run-if-empty` where applicable.
- Prefer creating backups before mutation (e.g., `git stash push -m "pre-rebase"`).

---

## Anti-Patterns (Rephrase These)

| Weak Prompt         | Better Prompt                                                                                                                                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| “Give kubectl help” | “List kubectl commands to debug CrashLoopBackOff for deployment api in namespace payments; include log + describe + events filtering sequence.”                                                                                                |
| “Fix my merge”      | “I tried merging feature/api into main; conflicts in routes/api.ts & README.md. Provide ordered resolution steps preserving feature changes but keeping main’s README header.”                                                                 |
| “SSH into server”   | “Provide an SSH command using jump host bastion.example.com (user ops) to reach internal host svc01 (user deploy), with agent forwarding disabled and a local port forward localhost:15432 -> svc01:5432; add host key verification guidance.” |
| “Do git stuff”      | “Create a sequence to: (1) sync fork with upstream main via rebase, (2) split last monolithic commit into 2 logical commits, (3) force-push safely guarding with remote ref check.”                                                            |

---

## Refinement Checklist

Before executing generated commands:

- Are environment assumptions explicit? (Kube context, current git branch)
- Are destructive flags (`-f`, `--force`, `--prune`) justified & commented?
- Is there a dry-run or preview variant?
- Are variables parameterized (e.g., `CLUSTER`, `NAMESPACE`, `BRANCH`)?
- Is error handling present (set -euo pipefail, traps, cleanup)?
- Are credentials or secrets avoided in plain text?

Refine Prompts Iteratively:

1. Start broad: objective + context.
2. Add constraints: versions, no external deps, timeouts.
3. Add output formatting: only commands, with comments, JSON, etc.
4. Enforce safety: require confirmation, dry-run, backups.
5. Optimize: request shorter / parameterized / idempotent version.

---

## Per-Domain Prompt Examples

Each domain: Simple, Advanced, Very Complex.

### Kubernetes (kubectl)

Simple:
“Write a kubectl diagnostic sequence (commented) to investigate a pod CrashLoopBackOff for deployment api in namespace payments: include listing pods with restart counts, describing the problematic pod, retrieving last 20 log lines (previous container if exists), and listing recent warning events filtered to that namespace. Output: single bash block; no destructive commands.”

Advanced:
“Create a parameterized bash snippet to rollout restart a deployment while capturing pre- and post-rollout replica & image digests. Requirements: vars DEPLOYMENT, NAMESPACE; verify context via `kubectl config current-context`; abort if deployment missing; show rollout status with timeout 120s; on failure, fetch describe + last 50 log lines from one new pod. Provide safety comments; no external tools.”

Very Complex:
“Design an incident triage script for cluster latency spikes across multiple namespaces (payments, billing, auth). Tasks: (1) Verify current-context matches prod-\* pattern, else exit. (2) Collect top CPU & memory consumers (pods) per namespace. (3) For each namespace, detect pending pods with unschedulable events. (4) Gather recent (5m) warnings. (5) If HPA exists for a deployment named api, output current vs target metrics. (6) Produce a timestamped tarball of collected JSON/YAML & a summary markdown. Constraints: use only kubectl, jq optional, no mutations. Provide script skeleton with functions & main.”

### Teleport (tsh)

Simple:
“Generate a tsh command to login to cluster prod with GitHub SSO, selecting role observer, and list available nodes with labels in JSON. Include explanation of each flag in comments only.”

Advanced:
“Produce a workflow to: (1) login to Teleport cluster staging (tsh), (2) obtain short-lived kube credentials for namespace payments, (3) exec into a pod named ledger-api-\* running container api with a readonly busybox debug shell, (4) record a session, (5) logout. Provide commands with placeholders for USER and CLUSTER; add note on least-privilege role usage.”

Very Complex:
“Draft a migration runbook using tsh to rotate user roles for a set of engineers: (1) enumerate current roles for a CSV user list, (2) propose diff (old -> new) in a markdown table, (3) apply updates via `tctl users edit` workflow interactively, (4) force session refresh by expiring certs, (5) verify new role permissions by attempting a restricted ssh and kube action (expect denial). Provide a bash outline with clearly marked manual checkpoints; no accidental destructive deletions.”

### SSH

Simple:
“Provide an SSH command (with comments) to connect to host app01.prod.example.com as deploy using key ~/.ssh/deploy_ed25519, strict host key checking enforced, and open a remote log file tail (follow last 50 lines of /var/log/app.log). Include note on first-time host key validation.”

Advanced:
“Construct a reusable bash function ssh_tunnel_db that: args host port local_port. It should create a controlled local port forward (localhost:local_port -> host:port) via a jump host bastion.prod, disable agent forwarding, enable ControlMaster multiplexing for speed, and verify the tunnel is live before returning. Include cleanup instructions (close control socket). No external deps.”

Very Complex:
“Create a hardened SSH bastion access script supporting: (1) chained jump hosts (corp-bastion -> segment-gateway -> target), (2) per-hop host key pinning via known_hosts snippets, (3) optional local SOCKS5 proxy mode, (4) logging of connection metadata to a local file (timestamp, target, exit code), (5) fail-fast on any unknown host key, (6) environment variable TARGET. Provide annotated bash with safety warnings.”

### Git

Simple:
“Give a sequence (commented) to: sync local main with origin, create a feature branch feature/improve-logging, stage only modified \*.go files, create a conventional commit feat(logging): refine request tracing, and push the new branch. Add a safety note if uncommitted changes unrelated exist.”

Advanced:
“Produce instructions to: (1) fetch upstream main into local fork, (2) rebase current feature branch atop updated main, (3) resolve an anticipated conflict in src/router.ts preferring feature changes but keeping any newly added imports from main, (4) run tests (placeholder command), (5) force-push with lease. Output: bash block with inline conflict resolution strategy comments.”

Very Complex (Multi-Branch Merge & History Surgery):
“I need to integrate branch feature/async-cache into main while preserving linear history and splitting a large commit. Current state: main (fast-forwardable), feature/async-cache (5 commits, last one ‘feat: async cache + metrics + refactor’ mixes concerns). Goal: (1) Interactive rebase to split last commit into three: cache layer, metrics instrumentation, refactor. (2) Squash fixup commits appropriately. (3) Merge into main via rebase (no merge commit). (4) Tag v1.4.0 after merge. (5) Provide rollback plan if force-push needed. Constraints: protect remote main (no force pushes), use annotated tag, create pre-merge safety stash. Output: a meticulously commented series of commands with placeholder conflict resolution instructions and a verification checklist (git log --oneline, git diff --name-status main@{1}..main).”

Very Complex (Cross-Branch Selective Merge & Conflict Resolution):
“Prepare a selective merge where only the directory src/cache/ and docs/perf.md from branch experimental/cache-rewrite should be integrated into feature/perf-updates. Steps: (1) Create a throwaway integration branch, (2) Use sparse checkout or git restore pathspec to cherry-pick only relevant content, (3) Resolve expected conflicts in cache_manager.go preferring experimental logic but retaining feature branch public API signatures, (4) Add tests placeholder, (5) Fold resulting changes into a single commit with clear message referencing both branches, (6) Merge back into feature/perf-updates without altering unrelated files. Provide command sequence and verification diff filters.”

Ultra Complex (Automated Merge Helper Script):
“Write a bash script merge_with_safety.sh that: (1) requires env VAR BASE=main, FEATURE (target branch) & INCOMING (branch to integrate). (2) Verifies clean working tree. (3) Fetches all remotes. (4) Creates backup branch safety/$FEATURE-$(date). (5) Attempts a no-commit merge of INCOMING into FEATURE. (6) If conflicts, outputs a sorted summary of conflicted paths, suggests a `git checkout --theirs` vs `--ours` heuristic based on path patterns (config in associative array), and aborts. (7) On success, appends a trailer line ‘Merged-from: $INCOMING’ to the commit message. (8) Displays a concise log of last 5 commits. (9) Dry-run mode printing commands only when DRY_RUN=1. Provide script skeleton with comments—no destructive pushes.”

---

## Data / Infra Multi-Step Example (Composite)

Prompt Example:
“Goal: produce a commented runbook that: (1) uses tsh to fetch kube creds for prod cluster, (2) runs kubectl triage steps for a memory leak in namespace billing, (3) establishes an SSH port-forward to a diagnostic endpoint exposed only on node, (4) stages a git hotfix branch with a one-line config change, (5) prepares a rollback tag. Constraints: read-only except the git change; no kubectl delete operations; require explicit confirmation before applying git commit. Output: markdown with separate sections + final summary table.”

---

## Escalation Signals (Move to Agent Mode)

- You now need to generate scripts plus run them, iterate, parse outputs.
- Multi-repo orchestration or cross-language scaffolding.
- Need validation loops (test -> refine -> benchmark).

If so, restate objective with acceptance criteria and escalate to Agent Mode guide structure.

---

## Mini Safety Reference

- Git: prefer `--force-with-lease` over `--force`.
- kubectl: use `--context` explicitly if multiple clusters; dry-run for create/apply.
- SSH: disable agent & X11 forwarding unless explicitly needed.
- tsh: limit roles; re-issue certs after role change.
- Scripts: start with `set -euo pipefail; IFS=$'\n\t'` and trap cleanup.

---

## Quick Start Prompt Template

“Objective: <what>. Context: <current state / versions>. Constraints: <no destructive / tools allowed>. Safety: <dry-run, backups>. Output: <commands only | commented script>. Provide: <verification checklist>.”

---

End of Copilot CLI Guide.
