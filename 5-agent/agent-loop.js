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

  for (let i = 0; i < MAX_STEPS; i++) {
    // Ask the model.
    const reply = await callModel(messages, definitions);
    messages.push(reply);

    // No tool asked for? Then this is the answer.
    if (!reply.tool_calls) {
      return reply.content;
    }

    // Task 2: Loop over all tool calls
    for (const toolCall of reply.tool_calls) {
      let result;

      // Task 3: Check if tool exists
      const tool = byName[toolCall.function.name];
      if (!tool) {
        result = `Error: there is no tool named "${toolCall.function.name}". Available tools: ${Object.keys(byName).join(", ")}`;
      } else {
        // Task 4: Catch JSON/run errors
        try {
          const input = JSON.parse(toolCall.function.arguments);
          result = await tool.run(input);
        } catch (e) {
          result = `Error: tool "${toolCall.function.name}" failed: ${e.message}`;
        }
      }

      // Ensure result is string
      result = String(result);

      // Task 5: Print trace
      console.log(`  [step ${i + 1}] ${toolCall.function.name}(${toolCall.function.arguments})`);
      console.log(`           -> ${result}`);

      // Give the result back.
      messages.push({ role: "tool", tool_call_id: toolCall.id, content: result });
    }
  }

  return "Error: Agent reached maximum steps.";
}
