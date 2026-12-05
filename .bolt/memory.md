# Project memory

## Product intent & audience

- Vite + React web project deployed via the platform's build pipeline; user actively iterating on deployment reliability.

## Brand personality & voice

- Not yet established; no explicit branding inputs so far.

## Visual design & UX direction

- No visual or UX context inferred yet.

## Decisions, constraints & rationale

- Framework: Vite + React (`vite.config.ts` with `@vitejs/plugin-react`).
- Deployment failures have occurred due to dependencies not being installed before build; `vite` and `@vitejs/plugin-react` must be present in `node_modules` at build time. Resolved by installing dependencies and verifying a clean build.
- Build environment uses rolldown-based tooling (WASM binding) inside WebContainer; experimental WASI warnings are benign noise, not errors.

## Open questions & assumptions

- Assumption: `vite` and `@vitejs/plugin-react` are correctly listed in `package.json`; missing install step was the cause, not missing declarations.
- Unknown: app's purpose, audience, and design requirements — await further context from user.