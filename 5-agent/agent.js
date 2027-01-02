// THE PROGRAM YOU RUN.   npm run 5 -- "What is 347 times 89?"
// Task 6 adds a system prompt. Task 7 turns this into a chat that remembers.

import { tools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";
import readline from "node:readline/promises";

const question = process.argv.slice(2).join(" ");

// TODO Task 6: put a { role: "system" } message first in this list.
const systemPrompt = `You are a helpful AI assistant.
- Use tools for exact math, dates/time, live data, and notes.
- Answer normal questions directly.
- If a tool returns "Error:", fix the input and try once more.`;

const messages = [{ role: "system", content: systemPrompt }];

if (question !== "") {
  messages.push({ role: "user", content: question });
  const answer = await runAgent(messages, tools);
  console.log("\n" + answer);
  process.exit();
}

// TODO Task 7: Turn the agent into a chat that remembers
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
while (true) {
  const userInput = await rl.question("\nYou: ");
  messages.push({ role: "user", content: userInput });
  const answer = await runAgent(messages, tools);
  console.log("\nAgent: " + answer);
}
