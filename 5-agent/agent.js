// THE PROGRAM YOU RUN.
// Task 6: System prompt.
// Task 7: Chat that remembers previous messages.

import { tools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const SYSTEM_PROMPT = `You are a helpful AI assistant.

Rules:
- Use available tools for exact math and reading notes.
- Answer normal questions directly without using tools.
- Give clear and understandable answers.`;

const messages = [
  { role: "system", content: SYSTEM_PROMPT }
];

const rl = createInterface({ input, output });

console.log("Chat started! Type exit to quit.");

while (true) {
  const question = (await rl.question("\nYou: ")).trim();

  if (question.toLowerCase() === "exit") {
    console.log("Goodbye!");
    break;
  }

  if (question === "") {
    continue;
  }

  messages.push({ role: "user", content: question });

  const answer = await runAgent(messages, tools);

  console.log("\nAssistant: " + answer);
}

rl.close();