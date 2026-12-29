// THE PROGRAM YOU RUN.   npm run 5
// Interactive chat that remembers the conversation and can use tools.
// Pass a question on the command line to answer once and exit:
//   npm run 5 -- "What is 347 times 89?"

import { createInterface } from "node:readline";
import { tools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";

const SYSTEM_PROMPT = [
  "You are a helpful AI assistant with access to tools.",
  "Use the appropriate tool for exact math, dates/time, live data, and notes instead of guessing or calculating in your head.",
  "Answer normal conversation and general questions directly without calling tools.",
  'If a tool returns a result starting with "Error:", fix the input and try once more.',
].join(" ");

// Keep one messages list for the whole session so the agent remembers earlier turns.
const messages = [{ role: "system", content: SYSTEM_PROMPT }];

async function ask(userText) {
  const previousLength = messages.length;
  messages.push({ role: "user", content: userText });

  try {
    return await runAgent(messages, tools);
  } catch (error) {
    // Roll back this turn so a half-finished tool call cannot break later requests.
    messages.length = previousLength;
    throw error;
  }
}

function formatAnswer(answer) {
  if (answer === null || answer === undefined) {
    return "(no text reply — the model may have requested another tool step)";
  }
  return String(answer);
}

// Bonus: if a question is passed on the command line, answer it once and exit.
const question = process.argv.slice(2).join(" ").trim();
if (question !== "") {
  const answer = await ask(question);
  console.log("\n" + formatAnswer(answer));
} else {
  const chat = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "You: ",
  });

  console.log('Chat started. Type a message and press Enter (type "exit" to quit).\n');
  chat.prompt();

  for await (const line of chat) {
    const userText = line.trim();

    if (userText === "") {
      chat.prompt();
      continue;
    }

    if (userText.toLowerCase() === "exit" || userText.toLowerCase() === "quit") {
      break;
    }

    try {
      const answer = await ask(userText);
      console.log("\nAgent: " + formatAnswer(answer) + "\n");
    } catch (error) {
      console.log("\nError: " + (error instanceof Error ? error.message : String(error)) + "\n");
    }

    chat.prompt();
  }

  chat.close();
  console.log("Goodbye!");
}
