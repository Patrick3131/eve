import { defineAgent, defineDynamic } from "eve";

export function researcher(model: string) {
  return defineAgent({
    description: "Research a topic.",
    model,
    experimental: { workflow: { retention: "default" } },
  });
}

export default defineDynamic((ctx) => researcher(ctx.model.id));
