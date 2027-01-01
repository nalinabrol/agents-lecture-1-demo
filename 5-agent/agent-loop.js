// THE AGENT LOOP: ask the model -> run requested tools -> repeat until done.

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

    // Run every tool call requested in this step.
    for (const toolCall of reply.tool_calls) {
      const name = toolCall.function.name;
      const rawArgs =
        typeof toolCall.function.arguments === "string"
          ? toolCall.function.arguments
          : JSON.stringify(toolCall.function.arguments || {});
      const tool = Object.hasOwn(byName, name) ? byName[name] : undefined;
      let result;

      if (!tool) {
        const availableTools = Object.keys(byName).join(", ") || "none";
        result =
          'Error: there is no tool named "' +
          name +
          '". Available tools: ' +
          availableTools;
      } else {
        let input;
        let parsed = false;

        try {
          input = JSON.parse(rawArgs === "" ? "{}" : rawArgs);
          parsed = true;
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          result = 'Error: invalid JSON arguments for "' + name + '": ' + message;
        }

        if (parsed) {
          try {
            const output = await tool.run(input);
            result = String(output);
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            result = 'Error: tool "' + name + '" failed: ' + message;
          }
        }
      }

      // Print a trace of every tool call and its result.
      console.log("  [step " + step + "] " + name + "(" + rawArgs + ")");
      console.log("           -> " + result);

      // Give the result back. The id says which request it answers.
      messages.push({ role: "tool", tool_call_id: toolCall.id, content: result });
    }
  }

  return "Stopped after " + MAX_STEPS + " steps without reaching a final answer.";
}
