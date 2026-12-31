import { callLLM } from "../llm.js";

const MAX_STEPS = 5;

export async function runAgent(messages, tools, callModel = callLLM) {
  const definitions = [];
  const byName = {};

  for (const tool of tools) {
    definitions.push(tool.definition);
    byName[tool.definition.function.name] = tool;
  }

  for (let step = 0; step < MAX_STEPS; step++) {
    const reply = await callModel(messages, definitions);
    messages.push(reply);

    if (!reply.tool_calls || reply.tool_calls.length === 0) {
      return reply.content;
    }

    for (const toolCall of reply.tool_calls) {
      const toolName = toolCall.function.name;
      const tool = byName[toolName];

      let result;

      // Task 3: Handle unknown tools.
      if (!tool) {
        result = `Error: there is no tool named "${toolName}". Available tools: ${Object.keys(byName).join(", ")}`;
      } else {
        // Task 4: Handle invalid JSON and tool errors.
        try {
          const input = JSON.parse(toolCall.function.arguments);
          result = await tool.run(input);
        } catch (error) {
          result = `Error: tool "${toolName}" failed: ${error.message}`;
        }
      }
      console.log(`[step ${step + 1}] ${toolName}(${toolCall.function.arguments})`);
      console.log(`         -> ${String(result)}`);
      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: String(result),
      });
    }
  }

  return "Error: Agent stopped after reaching the maximum number of steps.";
}
