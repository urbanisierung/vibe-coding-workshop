# Copilot Edit Mode

Edit Mode takes existing code (selection or file) and transforms it according to an instruction. You provide the intent; it produces a diff you can accept or reject.

## When to Use

- Refactoring a function/class without manually rewriting.
- Adding logging, types, validation, tests to existing code.
- Converting style (callbacks -> async/await, loops -> streams, etc.).
- Tight, localized changes across a selected region.

## Strengths

- Works directly on your codebase context.
- Produces a focused patch (reviewable diff).
- Fast iteration: adjust instruction and retry.

## Limitations

- Large multi-file architectural shifts better for Agent Mode.
- Ambiguous instructions = unexpected edits.
- Not ideal for greenfield multi-file scaffolding.

## Instruction Patterns

Use imperative, outcome-focused phrasing:

- "Refactor this function to be pure and add input validation; preserve behavior."
- "Add JSDoc + runtime parameter checks; throw TypeError on invalid input."
- "Convert to use streaming parsing to reduce memory usage; keep tests green."

### Good vs Weak

Weak: "Improve this." (too vague)
Strong: "Improve performance by removing repeated regex compilation; benchmark-like micro-optimizations only."

## Safety Checklist Before Applying Large Edits

- Have tests? Run before & after.
- Narrow selection to the minimal region.
- State invariants: "Must not change public method signatures."

---

## Per-Language Edit Instructions (Examples)

Each includes Simple (small tweak), Advanced (multi-aspect refactor), Very Complex (larger transformation still local enough for Edit Mode).

### TypeScript

Simple Instruction:
"Add explicit return types to all exported functions in this file; do not change logic."

Advanced Instruction:
"Refactor this data-fetch module: replace Promise constructor anti-patterns with async/await; add a retry helper with exponential backoff (max 3 attempts); surface a typed error union. Keep public API intact."

Very Complex Instruction:
"Transform this Redux slice into a Zustand store: preserve action semantics; remove unused selectors; add a derived computed property for 'activeCount'. Update types accordingly but don't touch unrelated files."

### Bash

Simple Instruction:
"Add `set -euo pipefail` and safe temp file creation using mktemp; clean up temp file on EXIT trap."

Advanced Instruction:
"Replace repeated grep|awk pipelines with a single awk program; reduce subshell use; keep output identical (byte-for-byte)."

Very Complex Instruction:
"Convert this long chained pipeline into a function-based script: separate parse(), transform(), emit(); include help (-h) and usage guard; still POSIX-compliant."

### Java

Simple Instruction:
"Add nullability annotations (Jakarta or JetBrains) to public methods; no logic changes."

Advanced Instruction:
"Refactor this service: introduce a small immutable config record, replace manual thread management with CompletableFuture, and add a timeout path that returns a fallback value. Keep existing public method names."

Very Complex Instruction:
"Split this 300-line class into cohesive smaller classes (Single Responsibility). Introduce an interface for the pluggable strategy portion. Maintain original public facade class with same methods delegating to new components."

### Go

Simple Instruction:
"Improve error handling: wrap returned errors with fmt.Errorf using %w; add sentinel errors where appropriate."

Advanced Instruction:
"Replace manual goroutine + channel worker supervision with a context-aware worker pool; include cancellation on first error while draining remaining tasks gracefully."

Very Complex Instruction:
"Refactor this package to remove global mutable state: inject dependencies via interfaces, add constructor functions, and provide a deterministic test seam via an in-memory implementation. Preserve exported function names."

---

## Data Aggregation (Edit Mode Scenario)

You might start with a naive script reading `data/sales_data.csv` fully into memory. Use Edit Mode to evolve it.

Progressive Instruction Sequence:

1. "Add revenue = quantity \* unit_price calculation and print total revenue per region."
2. "Refactor to stream the CSV (TypeScript: readline/createReadStream) to reduce memory usage."
3. "Write results to JSON file sales_summary.json with structure: { regions: {...}, products: {...}, topProduct: {name, revenue} }."
4. "Add basic CLI arg: --input <path>; default to data/sales_data.csv; validate file exists."

Example Single Edit Instruction (TypeScript):
"Enhance this script to: a) stream-read data/sales_data.csv, b) compute revenue per region & product, c) track top product, d) write a pretty JSON summary file, e) fail with exit code 1 on malformed numeric fields (but continue skipping blank lines). Do not introduce external deps."

Go Instruction Variant:
"Modify this Go program to skip malformed rows (log to stderr with line number) while still producing aggregates; add a --strict flag that instead exits non-zero on first malformed row."

---

## Crafting Strong Edit Instructions Checklist

- Imperative verb first (Add / Refactor / Convert / Replace / Introduce / Remove / Extract).
- List acceptance criteria bullets.
- State what must not change (APIs, signatures, behavior facets).
- Constrain libraries/tools allowed.
- Mention performance/memory or complexity goals if relevant.

Template:
"Refactor this <scope> to <goal>. Maintain <invariants>. Add <features>. Avoid <disallowed>. Provide <tests/docs/logging> if missing."

---

## Escalate to Agent Mode When

- Changes span many files with cross-cutting concerns.
- You need iterative decision-making (design -> implement -> validate -> adjust).
- Multiple tooling steps (generate -> run tests -> benchmark -> refine) required.

---

End of Edit Mode Guide.

---

## Example Source Files

Baseline files provided for practicing Edit Mode instructions (before transformation):

TypeScript:

- `examples/typescript/1-edit-mode-simple.ts`
- `examples/typescript/2-edit-mode-advanced.ts`
- `examples/typescript/3-edit-mode-very-complex.ts`

Bash:

- `examples/bash/1-edit-mode-simple.sh`
- `examples/bash/2-edit-mode-advanced.sh`
- `examples/bash/3-edit-mode-very-complex.sh`

Java:

- `examples/java/EditModeSimple.java`
- `examples/java/EditModeAdvanced.java`
- `examples/java/EditModeVeryComplex.java`

Go:

- `examples/go/edit_mode_simple.go`
- `examples/go/edit_mode_advanced.go`
- `examples/go/edit_mode_very_complex.go`

Use each file as the "before" state; select all contents and apply the corresponding instruction from this guide in Edit Mode to see an optimal transformation.
