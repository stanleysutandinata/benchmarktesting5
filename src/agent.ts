import { chat, type ChatMessage } from "./llm.js";
import { toolHandlers, toolSpecs } from "./tools.js";

const SYSTEM_PROMPT =
  "You are a helpful assistant. Use the available tools when they help you answer accurately.";

export async function runAgent(userInput: string): Promise<string> {
  const messages: ChatMessage[] = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: userInput },
  ];

  for (let step = 0; step < 8; step++) {
    const { message } = await chat(messages, toolSpecs);
    messages.push(message);

    if (!message.tool_calls || message.tool_calls.length === 0) {
      return message.content ?? "";
    }

    for (const call of message.tool_calls) {
      const handler = toolHandlers[call.function.name];
      let result: string;
      try {
        const args = JSON.parse(call.function.arguments || "{}");
        result = handler
          ? await handler(args)
          : `Unknown tool: ${call.function.name}`;
      } catch (err) {
        result = `Tool error: ${(err as Error).message}`;
      }
      messages.push({ role: "tool", content: result, tool_call_id: call.id });
    }
  }

  return "Reached maximum number of steps without a final answer.";
}
