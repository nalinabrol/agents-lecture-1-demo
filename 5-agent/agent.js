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

// Instruct the model on when to call tools vs. answer directly.
const systemPrompt = [
  "You are a helpful assistant with access to tools.",
  "Always use tools for:",
  "- exact mathematical calculations",
  "- dates and time",
  "- live data",
  "- retrieving or working with notes",
  "Answer ordinary conversational questions directly without calling tools.",
  'If a tool returns an error beginning with "Error:", fix the input and retry once. Do not retry more than once.',
].join("\n");

const messages = [
  { role: "system", content: systemPrompt },
  { role: "user", content: question },
];

const answer = await runAgent(messages, tools);
console.log("\n" + answer);
