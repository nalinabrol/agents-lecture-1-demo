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

// System instructions that steer when the model should call tools vs. reply directly.
const SYSTEM_PROMPT = [
  "You are a helpful assistant with access to tools.",
  "- Always use the appropriate tool for exact math, dates/time, live data, and reading or saving notes.",
  "- Answer normal conversational and general-knowledge questions directly without calling tools.",
  '- If a tool returns a message starting with "Error:", fix the input and try once more.',
].join("\n");

const messages = [
  { role: "system", content: SYSTEM_PROMPT },
  { role: "user", content: question },
];

const answer = await runAgent(messages, tools);
console.log("\n" + answer);
