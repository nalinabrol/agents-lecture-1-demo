// THE PROGRAM YOU RUN.
//   npm run 5                          -> interactive chat that remembers
//   npm run 5 -- "What is 347 * 89?"   -> answer one question and exit

import { createInterface } from "node:readline";
import { tools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";

const SYSTEM_PROMPT = [
  "You are a helpful assistant with access to tools.",
  "- Use tools for exact math, dates and time, live data, and reading or saving notes.",
  "- Answer normal conversational and general-knowledge questions directly without calling tools.",
  '- If a tool returns a message starting with "Error:", fix the input and try the tool once more before giving up.',
].join("\n");

// One conversation list for the whole session, starting with the system prompt.
const messages = [{ role: "system", content: SYSTEM_PROMPT }];

// Bonus: if a question is passed on the command line, answer it once and exit.
const question = process.argv.slice(2).join(" ");
if (question !== "") {
  messages.push({ role: "user", content: question });
  const answer = await runAgent(messages, tools);
  console.log("\n" + answer);
  process.exit(0);
}

// Otherwise, start an interactive chat that remembers earlier turns.
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "\nYou: ",
});

console.log('Agent chat started. Type "exit" to quit.');
rl.prompt();

for await (const line of rl) {
  const input = line.trim();
  if (input === "") {
    if (!rl.closed) rl.prompt();
    continue;
  }
  if (input.toLowerCase() === "exit" || input.toLowerCase() === "quit") {
    break;
  }

  messages.push({ role: "user", content: input });
  const answer = await runAgent(messages, tools);
  console.log("\nAgent: " + answer);
  if (!rl.closed) rl.prompt();
}

rl.close();
console.log("\nBye!");
