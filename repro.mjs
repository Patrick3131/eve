// Exercise Eve 1.14.0's runtime validator directly, without a model call.
import { normalizeDynamicSubagentAgentConfig } from "./node_modules/eve/dist/src/runtime/subagents/dynamic-agent-config.js";
import { researcher } from "./agent/subagents/researcher/agent.ts";

await normalizeDynamicSubagentAgentConfig({
  name: "researcher",
  value: researcher("openai/gpt-5.4"),
  state: new Map(),
  modelMetadata: async () => ({
    models: [{ slug: "openai/gpt-5.4", providers: [{ provider: "openai", providerModelId: "gpt-5.4", contextWindowTokens: 100000 }] }],
    providerAliases: {},
  }),
});
