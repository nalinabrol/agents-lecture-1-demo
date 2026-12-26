// THE PROGRAM YOU RUN.   npm run 5 -- "What is 347 times 89?"
// Task 6 adds a system prompt. Task 7 turns this into a chat that remembers.

import { loadTools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";

const tools = await loadTools();
console.log("Tools: " + tools.map((t) => t.definition.function.name).join(", "));

const question = process.argv.slice(2).join(" ");
if (!question) {
  console.log('Ask a question: npm run 5 -- "What is 347 times 89?"');
  process.exit();
}

// TODO Task 6: start this list with a { role: "system" } message.
const messages = [{ role: "user", content: question }];
const answer = await runAgent(messages, tools);
console.log("\n" + answer);
