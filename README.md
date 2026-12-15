# Dynamic subagent retention in Eve 1.14.0

Minimal app from `npx eve@latest init`. Run with Node 24.22.3 or 26.

```sh
npm ci
npm run typecheck
npx eve info
EVE_LOG_LEVEL=debug node repro.mjs
```

The first two checks pass. The last command sends the same definition returned by the dynamic subagent directly to Eve's runtime validator with synthetic model metadata. No model key is needed.

Remove the `experimental` line in `agent/subagents/researcher/agent.ts` and rerun `node repro.mjs`. It exits successfully.
