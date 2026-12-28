// THE AGENT LOOP: repeat ask -> run tool -> ask again until done.
// Tasks 1 to 5 turn it into a real agent. Read ISSUES.md.

import { callLLM } from "../llm.js";

const MAX_STEPS = 5;

// messages: the conversation so far.
// tools: the list from load-tools.js.
// callModel: the model to ask. Normally callLLM. The tests swap in a fake one.
// Gives back the model's final answer as text.
export async function runAgent(messages, tools, callModel = callLLM) {
  const definitions = []; // the menu cards the model reads
  const byName = {}; // finds a tool by its name, e.g. byName["calculator"]
  for (const tool of tools) {
    definitions.push(tool.definition);
    byName[tool.definition.function.name] = tool;
  }

  for (let step = 1; step <= MAX_STEPS; step++) {
    // Ask the model.
    const reply = await callModel(messages, definitions);
    messages.push(reply);

    // No tool asked for? Then this is the final answer.
    if (!reply.tool_calls || reply.tool_calls.length === 0) {
      return reply.content;
    }

    // TODO Task 2: this only runs the FIRST tool call. Run all of them.
    const toolCall = reply.tool_calls[0];

    // TODO Task 3: what if the model asks for a tool we don't have?
    const tool = byName[toolCall.function.name];

    // TODO Task 4: JSON.parse and tool.run can both throw an error. Catch them.
    const input = JSON.parse(toolCall.function.arguments); // text -> object
    const result = await tool.run(input); // await, because some tools use fetch()

    // TODO Task 5: print what was called and what came back.

    // Give the result back. The id says which request it answers.
    messages.push({ role: "tool", tool_call_id: toolCall.id, content: result });
  }

  return "Stopped after " + MAX_STEPS + " steps without reaching a final answer.";
}

