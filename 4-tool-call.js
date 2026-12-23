// DEMO 4 (teacher only): one tool call, one step at a time.
// Run: npm run 4      Press Enter to move to the next step.
// Students write their own version of this in Lecture 2.

import { readdirSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { callLLM } from "./llm.js";

// The tool itself: an ordinary function in our code.
function list_files({ path }) {
  try {
    return readdirSync(path).join("\n");
  } catch (error) {
    return "Error: " + error.message;
  }
}

// The description of the tool: the only part the model ever sees.
const tools = [
  {
    type: "function",
    function: {
      name: "list_files",
      description: "List the names of the files in a folder.",
      parameters: {
        type: "object",
        properties: {
          path: { type: "string", description: "The folder to look in" },
        },
        required: ["path"],
      },
    },
  },
];

console.log("STEP 1: we send the question AND the list of tools\n");
const messages = [{ role: "user", content: "What files are in my marks-app2 folder?" }];
console.log(JSON.stringify({ messages, tools }, null, 2));
await pause();

console.log("STEP 2: the model replies with a request, not an answer\n");
const reply = await callLLM(messages, tools);
messages.push(reply);
console.log(JSON.stringify(reply, null, 2));

if (!reply.tool_calls) {
  console.log("\nThe model answered without asking for the tool. Run the demo again.");
  process.exit(1);
}
console.log("\n>>> Has anything run yet?");
await pause();

console.log("STEP 3: OUR code runs the tool\n");
for (const call of reply.tool_calls) {
  // There is only one tool today. Lecture 2 picks the right one by name.
  const input = JSON.parse(call.function.arguments); // arguments arrive as text
  console.log("Running " + call.function.name + " with", input);

  const result = list_files(input);
  console.log(result);

  messages.push({ role: "tool", tool_call_id: call.id, content: result });
}
await pause();

console.log("STEP 4: we send the result back, and the model answers\n");
const answer = await callLLM(messages, tools);
console.log(answer.content);

async function pause() {
  if (process.stdin.isTTY) {
    const keyboard = createInterface({ input: process.stdin, output: process.stdout });
    await keyboard.question("\n[Press Enter]");
    keyboard.close();
  }
  console.log("\n========================================\n");
}
