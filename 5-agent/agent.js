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

// TODO Task 6: put a { role: "system" } message first in this list.
const systemPrompt = {
  role: "system",
  content: `You are a helpful assistant.
- Use tools for exact math, dates/time, live data, and notes.
- Answer normal questions directly.
- If a tool returns "Error:", fix the input and try once more.`,
};

const messages = [systemPrompt, { role: "user", content: question }];

const answer = await runAgent(messages, tools);
console.log("\n" + answer);
