// THE AGENT LOOP. Right now it is demo 4: ONE round of tool calling.
// Tasks 1 to 5 turn it into a real agent. Read ISSUES.md.

import { callLLM } from "../llm.js";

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

  const MAX_STEPS = 5;

  for (let step = 1; step <= MAX_STEPS; step++) {
    // Ask the model.
    const reply = await callModel(messages, definitions);
    messages.push(reply);

    // No tool asked for? Then this is the answer.
    if (!reply.tool_calls || reply.tool_calls.length === 0) {
      return reply.content;
    }

    // Handle every tool call in the reply, not just the first one.
    for (const toolCall of reply.tool_calls) {
      const toolName = toolCall.function.name;
      let result;

      if (!Object.hasOwn(byName, toolName)) {
        const available = Object.keys(byName).join(", ");
        result = `Error: there is no tool named "${toolName}". Available tools: ${available}`;
      } else {
        const tool = byName[toolName];
        let input;
        try {
          input = JSON.parse(toolCall.function.arguments); // text -> object
        } catch (err) {
          result = `Error: invalid JSON arguments: ${err?.message ?? String(err)}`;
        }

        if (result === undefined) {
          try {
            result = String(await tool.run(input)); // await, because some tools use fetch()
          } catch (err) {
            result = `Error: tool "${toolName}" failed: ${err?.message ?? String(err)}`;
          }
        }
      }

      // Print a trace of every tool call step and its result.
      console.log(`  [step ${step}] ${toolName}(${toolCall.function.arguments})`);
      console.log(`           -> ${result}`);

      // Give the result back. The id says which request it answers.
      messages.push({ role: "tool", tool_call_id: toolCall.id, content: result });
    }
  }

  return "Error: reached MAX_STEPS (5) without a final answer.";
}
