import { tools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";
import readline from "node:readline";

const systemPrompt = {
  role: "system",
  content: `You are a helpful assistant.
- Use tools for exact math, dates/time, live data, and notes.
- Answer normal questions directly.
- If a tool returns "Error:", fix the input and try once more.`,
};

const messages = [systemPrompt];

// If a question is passed on the command line, answer it once and exit.
const question = process.argv.slice(2).join(" ");
if (question !== "") {
  messages.push({ role: "user", content: question });
  const answer = await runAgent(messages, tools);
  console.log("\n" + answer);
  process.exit();
}

// Otherwise, start a chat loop.
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
console.log("Chat started. Type 'exit' to quit.");
rl.setPrompt("> ");
rl.prompt();

rl.on("line", async (line) => {
  if (line.trim().toLowerCase() === "exit") process.exit();
  messages.push({ role: "user", content: line });
  const answer = await runAgent(messages, tools);
  console.log("\n" + answer + "\n");
  rl.prompt();
});
