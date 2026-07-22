import type { ToolSpec } from "./llm.js";

export type ToolHandler = (args: Record<string, unknown>) => Promise<string>;

export const toolSpecs: ToolSpec[] = [
  {
    type: "function",
    function: {
      name: "get_current_time",
      description: "Get the current date and time (UTC).",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "web_search",
      description:
        "Search the web for current information and return relevant results.",
      parameters: {
        type: "object",
        properties: {
          query: { type: "string", description: "The search query." },
        },
        required: ["query"],
      },
    },
  },
];

export const toolHandlers: Record<string, ToolHandler> = {
  async get_current_time() {
    return new Date().toISOString();
  },

  async web_search(args) {
    // TODO: not implemented yet
    void args;
    throw new Error("web_search is not implemented");
  },
};
