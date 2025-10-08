# Autoflow

A tiny TypeScript monorepo (core, dsl, type-tests) used to learn:  
1. pnpm workspaces & TypeScript project references  
2. Designing a flow/block DSL  
3. AI guardrails concepts (type-level safety as an analogy)

## Install & Build
pnpm install  
pnpm build

## Packages
- @autoflow/core – base types
- @autoflow/dsl – builder + connect typing
- @autoflow/type-tests – exploratory type checks

Learning focus: reproducible builds (pnpm), clear dependency graphs, and enforcing "guardrails" via static types.

See: [package.json](package.json)