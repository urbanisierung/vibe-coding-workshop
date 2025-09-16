# Copilot Ask Mode

Ask Mode is for fast, conversational assistance: answering questions, generating small snippets, exploring APIs, clarifying errors, brainstorming approaches. Think of it as an AI pair who has not yet committed to editing your files.

## When to Use

- You need conceptual help ("Explain...", "Compare...", "What's the complexity of...").
- You want a focused code snippet without modifying existing files yet.
- You're exploring library syntax or pattern alternatives.
- You want to draft prompts for Edit or Agent modes.

## Strengths

- Low friction; rapid iteration.
- Great for experimentation & narrowing scope.
- Produces _drafts_ you can refine before committing.

## Limitations

- Won't apply changes to your repo automatically.
- Longer multi-step instructions may lose structure—better moved to Agent Mode.
- No context from unshared local files unless you paste or reference them.

## Prompt Patterns

Use explicit roles + constraints + output shape. Examples:

1. Task + Format: "Generate a TypeScript function that validates an email. Return only the function."
2. Comparison: "Compare Go interfaces vs Java interfaces: bullet list, 120 words max."
3. Error clarification: "I get `NullPointerException` in this snippet <code>...</code>. Explain likely causes ranked."
4. Refinement: "Shorten previous answer to 3 bullets."

## Anti-Patterns (Rephrase These)

- Vague: "Help with code" -> Instead: "Explain how to debounce a function in TypeScript; include time complexity."
- Overloaded: 10 disjoint requests—split them.
- Hidden constraints: state formatting, limits, versions explicitly.

---

## Per-Language Prompt Examples

Each language has: Simple, Advanced, Very Complex.

### TypeScript

Simple:
"Write a TypeScript type guard `isNonEmptyString(value: unknown): value is string` with tests for true/false cases. Output: guard + minimal Jest tests."

Advanced:
"Design a reusable generic `Result<T,E>` type with helpers: `ok`, `err`, `map`, `mapError`, `unwrapOr`. Provide usage examples with an async fetch wrapper. Keep under 120 lines."

Very Complex:
"I need a lightweight in-memory event bus in TypeScript with: typed channels, wildcard subscribers, once handlers, backpressure warning after 10 listeners, and a timing diagnostic method returning average dispatch latency. Provide implementation + short README section (no more than 8 lines) describing API. Do not include build setup."

### Bash

Simple:
"Show a portable Bash snippet that checks if a directory exists and creates it if missing, failing if path is a file. Add comments."

Advanced:
"Write a Bash script that watches a directory for newly created `.log` files and appends a timestamped header before the first line. Use inotifywait if available; fallback to polling. Keep POSIX-compatible where possible."

Very Complex:
"Generate a Bash script named `backup_diff.sh` that: (1) syncs a source dir to a versioned target subfolder with date, (2) generates a manifest of SHA256 hashes, (3) prunes backups keeping: last 7 daily, last 4 weekly, last 6 monthly. Provide usage + safety checklist comments at top. No external deps beyond coreutils + find + sha256sum."

### Java

Simple:
"Provide a Java 21 record `Money` with currency (ISO 4217) + amount (BigDecimal) and a static factory that validates scale (<=2). Include a JUnit 5 test demonstrating validation failure."

Advanced:
"Implement a sealed hierarchy `Expression` (Const, Add, Multiply) plus a visitor that evaluates and pretty-prints with minimal parentheses. Include a JUnit 5 test building (2 + 3) \* 4. Keep total code under 140 lines."

Very Complex:
"Design a small pluggable retry framework in Java: interface RetryPolicy, exponential backoff with jitter implementation, circuit breaker wrapper, functional style usage with lambdas, and metrics collector (success/failure counts, last error type). Include a concise example demonstrating wrapping a flaky supplier. No external libs; JDK only."

### Go

Simple:
"Write a Go function `ReverseWords(s string) string` that preserves internal spacing (multiple spaces retained) but reverses word order. Include a table-driven test."

Advanced:
"Create a Go generic `Set[T comparable]` with methods: Add, Remove, Has, Len, Slice, Union, Intersect. Provide benchmarks for Union and Intersect (use testing.B)."

Very Complex:
"Implement a minimal worker pool in Go supporting: task submission with context cancellation, dynamic resize, pending queue length inspection, graceful shutdown with timeout, and a health snapshot struct (ActiveWorkers, QueueLen, Completed). Include example usage in `main` and tests for resize + cancellation edge case."

---

## Data Aggregation Example (Ask Mode)

Dummy dataset: `data/sales_data.csv` (created in repo).
Columns: order_id, date, region, product, quantity, unit_price.

Goal: produce JSON aggregations (total revenue per region, per product, top-selling product overall) using a prompt only (no file edits yet).

Example Prompt (Language-Agnostic Clarification Request):
"Given the CSV at data/sales_data.csv with headers order_id,date,region,product,quantity,unit_price:

1. Show a TypeScript Node script that: reads the file (stream preferred), computes: a) total revenue per region, b) total units & revenue per product, c) overall top product by revenue, d) grand totals. 2. Output pretty-printed JSON to sales_summary.json. 3. Include basic error handling & input validation. 4. Don't use external deps beyond Node built-ins. Return only the code."

Variant (Go):
"Write a Go program that loads data/sales_data.csv, calculates revenue = quantity\*unit_price, builds a struct with RegionSummaries, ProductSummaries, and writes JSON to stdout. Use encoding/csv & encoding/json. Handle malformed rows gracefully (skip & count)."

Variant (Bash + jq expectation):
"Provide a Bash one-liner (can span multiple lines with backslashes) that: parses data/sales_data.csv (skip header) and outputs JSON array of objects with region, product, revenue (quantity\*unit_price) using awk; then pipes to jq to group by region summing revenue. Assume awk + jq available."

---

## Moving from Ask to Other Modes

- If the snippet looks good but needs integration: switch to Edit Mode with the file open.
- If you need multi-file orchestration or iterative validation: escalate to Agent Mode.

## Quick Prompt Refinement Checklist

- State desired output form (code only? explanation?).
- Constrain length if needed.
- Provide domain context (versions, constraints).
- Enumerate acceptance criteria.
- Ask for tests/examples to validate correctness.

---

## Mini Cheat Sheet

Pattern | Phrase Starter | Benefit
Explain concept | "Explain X to a mid-level dev..." | Calibrated depth
Generate code | "Write a function that... Accept: ... Reject: ..." | Explicit criteria
Refactor idea | "Outline steps to refactor..." | Plan first
Error analysis | "Given stack trace: ... rank causes" | Prioritized fixes
Optimization | "Given this function: ... propose 3 micro-optimizations" | Focused improvements

---

End of Ask Mode Guide.
