import { callLLM } from "../llm.js";

export async function runAgent(messages, tools, callModel = callLLM) {
  const definitions = [];
  const byName = {};

  for (const tool of tools) {
    definitions.push(tool.definition);
    byName[tool.definition.function.name] = tool;
  }

  const MAX_STEPS = 5;

  for (let step = 1; step <= MAX_STEPS; step++) {
    const reply = await callModel(messages, definitions);
    messages.push(reply);

    if (!reply.tool_calls || reply.tool_calls.length === 0) {
      return reply.content;
    }

    for (const toolCall of reply.tool_calls) {
      const toolName = toolCall.function.name;
      const tool = byName[toolName];

      let result;

      if (!tool) {
        const availableTools = Object.keys(byName).join(", ");
        result = `Error: there is no tool named "${toolName}". Available tools: ${availableTools}`;
      } else {
        try {
          const input = JSON.parse(toolCall.function.arguments);
          result = await tool.run(input);
        } catch (error) {
          result = `Error: tool "${toolName}" failed: ${error.message}`;
        }
      }

      console.log(`[step ${step}] ${toolName}(${toolCall.function.arguments})`);
      console.log(`         -> ${result}`);

      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: String(result)
      });
    }
  }

  return "Maximum steps reached. Stopping to avoid an infinite loop.";
}