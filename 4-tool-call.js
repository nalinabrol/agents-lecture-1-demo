// DEMO 4: one tool call, in four steps.
// Run: npm run 4      Press Enter to move to the next step.

import { readdirSync } from "node:fs"; // reads the names in a folder
import { callLLM } from "./llm.js";    // demo 1, inside a function
import { pause } from "./pause.js";    // waits for the Enter key

// THE TOOL has two halves.
// Half 1: the function. Only our code sees this.
function list_files(input) {
  const names = readdirSync(input.path);
  return names.join("\n");
}

// Half 2: the description. This is the only part the model sees.
const listFilesDescription = {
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
};
const tools = [listFilesDescription];

console.log("STEP 1: we send the question and the list of tools\n");
const messages = [
  { role: "user", content: "What files are in my marks-app folder?" },
];
console.log(JSON.stringify({ messages, tools }, null, 2));
await pause();

console.log("STEP 2: the model asks for a tool\n");
const reply = await callLLM(messages, tools);
messages.push(reply);
console.log(JSON.stringify(reply, null, 2));

// Sometimes the model just answers. Then there is no tool to run.
if (!reply.tool_calls) {
  console.log("\nThe model did not ask for the tool. Run the demo again.");
  process.exit();
}
console.log("\n>>> Has anything run yet?");
await pause();

console.log("STEP 3: OUR code runs the tool\n");
const toolCall = reply.tool_calls[0];
const input = JSON.parse(toolCall.function.arguments); // text -> object
const result = list_files(input);
console.log(result);

// The id tells the model which request this result belongs to.
messages.push({ role: "tool", tool_call_id: toolCall.id, content: result });
await pause();

console.log("STEP 4: we send everything back, and the model answers\n");
const answer = await callLLM(messages, tools);
console.log(answer.content);

// TRY THIS: make a new folder with two files in it, and ask about that one.
