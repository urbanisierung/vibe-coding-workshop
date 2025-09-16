# Vibe Coding Workshop

Resources to introduce "Vibe Coding" with GitHub Copilot across its three core interaction modes: Ask, Edit, Agent.

## Quick Mode Comparison

| Mode  | Primary Use                              | Scope              | Output Style                   | Best For                | Escalate When             |
| ----- | ---------------------------------------- | ------------------ | ------------------------------ | ----------------------- | ------------------------- |
| Ask   | Conversational Q&A & snippets            | Single concept     | Text / small code              | Exploration, drafting   | Need edits across files   |
| Edit  | Targeted transformation of existing code | Selection / file   | Patch (diff)                   | Refactors, enhancements | Multi-step orchestration  |
| Agent | Multi-step autonomous workflow           | Multi-file / tasks | Planned actions + edits + runs | Features, pipelines     | Need only a quick snippet |

## Guides

- `copilot-modes/0-ask-mode.md` – Patterns for exploratory prompts & snippet generation
- `copilot-modes/1-edit-mode.md` – Crafting precise transformation instructions
- `copilot-modes/2-agent-mode.md` – Multi-step task planning & execution

## Data Example

A sample CSV at `data/sales_data.csv` is referenced in all three guides to illustrate progressively more sophisticated data aggregation prompts.

## Suggested Workshop Flow

1. Concept Primer (5m): Differences between modes
2. Ask Mode Live Demo (10m): Build & refine a TypeScript aggregation snippet
3. Edit Mode Demo (10m): Refactor naive script into streaming version
4. Agent Mode Demo (15m): Full feature (script + test + README)
5. Q&A + Prompt Clinic (Remaining)

## Prompt Quality Checklist

- Clear objective
- Explicit acceptance criteria
- Constraints (versions, deps)
- Output format stated
- Non-goals to avoid drift

## Next Ideas

- Add parallel Python examples
- Include performance benchmarking scenario
- Provide pre/post diffs for a sample refactor

Happy building!
