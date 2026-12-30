// THE PROGRAM YOU RUN.   npm run 5 -- "What is 347 times 89?"
// Task 6 adds a system prompt. Task 7 turns this into a chat that remembers.

import { tools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";

// Everything typed after "npm run 5 --" is the question.
const question = process.argv.slice(2).join(" ");
if (question === "") {
  console.log('Ask a question: npm run 5 -- "What is 347 times 89?"');
  process.exit();
}

const SYSTEM_PROMPT = [
  "You are a helpful assistant with access to tools.",
  "- Use tools for exact math, dates and time, live data, and reading or saving notes.",
  "- Answer normal conversational and general-knowledge questions directly without calling tools.",
  '- If a tool returns a message starting with "Error:", fix the input and try the tool once more before giving up.',
].join("\n");

const messages = [
  { role: "system", content: SYSTEM_PROMPT },
  { role: "user", content: question },
];

const answer = await runAgent(messages, tools);
console.log("\n" + answer);
