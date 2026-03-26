# pi-ctx

Lean-context tools for Pi.

`pi-ctx` is a Pi package inspired by [lean-ctx](https://github.com/yvgude/lean-ctx). The goal is to bring context-efficient file reading and shell interaction into the Pi extension ecosystem without porting the original MCP server directly.

## Vision

Pi already has a strong extension model, tool system, and package workflow. `pi-ctx` focuses on adding a missing layer: **context intelligence**.

The first milestone is an MVP with four tools:

- `smart_read`
- `smart_shell`
- `delta_read`
- `context_fill`

## Why this project exists

Large coding sessions often waste context on:

- full-file reads when only signatures are needed
- noisy shell output
- repeated re-reads of large files
- unstructured context selection when working across many files

`pi-ctx` aims to reduce that waste while staying native to Pi.

## Architecture direction

This project is intentionally **not** a direct MCP port of lean-ctx.

Instead, it follows the Pi package model:

- TypeScript extensions
- `pi.registerTool()` for LLM-callable tools
- local package install via `pi install /path/to/package`
- future git/npm distribution as a reusable Pi package

## Planned tools

### 1. `smart_read`
Adaptive file reading with multiple modes:

- `auto`
- `full`
- `map`
- `signatures`
- `diff`
- `aggressive`
- `entropy`

### 2. `smart_shell`
A shell wrapper that compresses noisy output and preserves the most useful signals.

### 3. `delta_read`
A focused re-read tool that returns only what changed since the last snapshot.

### 4. `context_fill`
A budget-aware context selector that decides which files to read and how to read them.

## Current status

Early scaffold.

What already exists:
- Pi package skeleton
- first extension scaffold for `smart_read`
- initial design notes for `smart_read`

## Repository layout

```text
pi-ctx/
├── docs/
│   └── smart-read.md
├── extensions/
│   └── smart-read/
│       ├── package.json
│       └── src/
│           └── index.ts
└── package.json
```

## Development approach

We will evolve this project incrementally:

1. build `smart_read` first
2. validate ergonomics inside Pi
3. add snapshots and diffing
4. add shell compression
5. add context budget orchestration
6. revisit built-in tool overrides only if they prove necessary

## Branching strategy

Recommended workflow:

- `main` → stable history
- `feat/smart-read-v1`
- `feat/smart-shell-v1`
- `feat/delta-read-v1`
- `feat/context-fill-v1`
- `docs/*` for documentation-only work
- `spike/*` for experiments and prototypes

## Inspiration

- [lean-ctx](https://github.com/yvgude/lean-ctx)
- [pi-mono](https://github.com/badlogic/pi-mono)
- [agent-pi](https://github.com/ruizrica/agent-pi)

## License

TBD.
