import { tools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";
import readline from "node:readline";

const messages = [
  {
    role: "system",
    content: `You are a helpful assistant.

Use tools for exact math, dates and time, live data, and notes whenever the required tool is available.

Answer normal questions directly without using tools.

If a tool returns an Error:, fix the input and try that tool one more time.

Remember details shared earlier in the conversation.

Never make up tool results.`
  }
];

const question = process.argv.slice(2).join(" ");

if (question) {
  messages.push({ role: "user", content: question });
  const answer = await runAgent(messages, tools);
  console.log("\n" + answer);
} else {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "\n> "
  });

  console.log('Chat started. Type "exit" to quit.');
  rl.prompt();

  for await (const line of rl) {
    const input = line.trim();

    if (input.toLowerCase() === "exit") {
      rl.close();
      break;
    }

    if (input) {
      messages.push({ role: "user", content: input });

      try {
        const answer = await runAgent(messages, tools);
        console.log("\n" + answer);
      } catch (error) {
        console.log("Error:", error.message);
      }
    }

    rl.prompt();
  }
}