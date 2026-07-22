import { createInterface } from "node:readline/promises";
import { runAgent } from "./agent.js";

const rl = createInterface({ input: process.stdin, output: process.stdout });

console.log("Assistant ready. Type a question (or 'exit').");
for (;;) {
  const line = await rl.question("> ");
  if (line.trim().toLowerCase() === "exit") break;
  try {
    console.log(await runAgent(line));
  } catch (err) {
    console.error("Error:", (err as Error).message);
  }
}
rl.close();
