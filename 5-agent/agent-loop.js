import { callLLM } from "../llm.js";

export async function runAgent(messages, tools, callModel = callLLM) {
  const definitions = [];
  const byName = {};
  for (const tool of tools) {
    definitions.push(tool.definition);
    byName[tool.definition.function.name] = tool;
  }

  const MAX_STEPS = 5;
  for (let step = 0; step < MAX_STEPS; step++) {
    // Ask the model.
    const reply = await callModel(messages, definitions);
    messages.push(reply);

    // No tool asked for? Then this is the answer.
    if (!reply.tool_calls || reply.tool_calls.length === 0) {
      return reply.content;
    }

    // Loop over ALL tool calls in the reply.
    for (const toolCall of reply.tool_calls) {
      const tool = byName[toolCall.function.name];

      let result;
      if (!tool) {
        result = `Error: there is no tool named "${toolCall.function.name}". Available tools: ${Object.keys(byName).join(", ")}`;
      } else {
        try {
          const input = JSON.parse(toolCall.function.arguments); // text -> object
          result = await tool.run(input); // await, because some tools use fetch()
        } catch (error) {
          result = `Error: tool "${toolCall.function.name}" failed: ${error.message}`;
        }
      }

      // Print what was called and what came back.
      console.log(`  [step ${step + 1}] ${toolCall.function.name}(${toolCall.function.arguments})\n           -> ${result}`);

      // Give the result back. The id says which request it answers.
      messages.push({ role: "tool", tool_call_id: toolCall.id, content: String(result) });
    }
  }

  return "Error: MAX_STEPS reached, model is stuck.";
}
