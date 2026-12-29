import { tools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";
import readline from "node:readline";

// Everything typed after "npm run 5 --" is the question.
const question = process.argv.slice(2).join(" ");

// Task 6: Add system prompt
const messages = [
  { role: "system", content: "You are a helpful agent. Use tools for exact math, dates/time, live data, and notes. Answer normal questions directly. If a tool returns Error, fix the input and try once more." },
];

if (question !== "") {
  messages.push({ role: "user", content: question });
  const answer = await runAgent(messages, tools);
  console.log("\n" + answer);
  process.exit();
}

// Task 7: Chat loop
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
console.log("Ask me anything!");
rl.on("line", async (line) => {
  messages.push({ role: "user", content: line });
  const answer = await runAgent(messages, tools);
  messages.push({ role: "assistant", content: answer });
  console.log("\n" + answer + "\n");
});
