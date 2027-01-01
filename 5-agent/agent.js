// THE PROGRAM YOU RUN.
// Chat mode:        npm run 5
// Single question:  npm run 5 -- "What is 347 times 89?"

import { createInterface } from "node:readline";
import { tools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";

const SYSTEM_PROMPT = [
  "You are a helpful assistant with access to tools.",
  "- Use tools for exact math, dates/time, live data, and reading or saving notes.",
  "- Prefer a single tool call whenever one operation is enough.",
  "- Answer normal conversational questions directly without calling tools.",
  '- If a tool returns a message starting with "Error:", fix the input and try once more.',
].join("\n");

// One conversation list for the whole session so the agent remembers earlier turns.
const messages = [{ role: "system", content: SYSTEM_PROMPT }];

// Bonus: if a question is passed on the command line, answer it once and exit.
const question = process.argv.slice(2).join(" ").trim();

if (question !== "") {
  messages.push({ role: "user", content: question });
  const answer = await runAgent(messages, tools);
  console.log("\n" + answer);
} else {
  console.log('Chat started. Type a message and press Enter (type "exit" to quit).\n');

  const isInteractive = Boolean(process.stdin.isTTY);
  const chat = createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: isInteractive,
    prompt: "You: ",
  });

  if (isInteractive) {
    chat.prompt();
  }

  for await (const line of chat) {
    const input = line.trim();

    if (input === "") {
      if (isInteractive) {
        chat.prompt();
      }
      continue;
    }

    if (!isInteractive) {
      console.log("You: " + input);
    }

    if (input.toLowerCase() === "exit" || input.toLowerCase() === "quit") {
      chat.close();
      break;
    }

    const turnStart = messages.length;
    messages.push({ role: "user", content: input });

    try {
      const answer = await runAgent(messages, tools);
      console.log("\nAgent: " + answer + "\n");
    } catch (error) {
      // Remove any messages added during the failed turn so history stays clean.
      messages.length = turnStart;
      const message = error instanceof Error ? error.message : String(error);
      console.log("\nError: " + message + " (please try again)\n");
    }

    if (isInteractive) {
      chat.prompt();
    }
  }
}
