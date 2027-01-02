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

   // Task 1: ask, run the tool, repeat. Stop after MAX_STEPS rounds.
  const MAX_STEPS = 5;

  for (let step = 0; step < MAX_STEPS; step++) {
    // Ask the model.
    const reply = await callModel(messages, definitions);
    messages.push(reply);

    // No tool asked for? Then this is the answer.
    if (!reply.tool_calls?.length) {
      return reply.content;
    }

        // Task 2: run every tool the model asked for, not just the first.
    for (const toolCall of reply.tool_calls) {
      // TODO Task 3: what if the model asks for a tool we don't have?
      const tool = byName[toolCall.function.name];
      if (!tool) {
  messages.push({
    role: "tool",
    tool_call_id: toolCall.id,
    content: `Error: there is no tool named "${toolCall.function.name}". Available tools: ${Object.keys(byName).join(", ")}.`,
  });
  continue;
}

      // TODO Task 4: JSON.parse and tool.run can both throw an error. Catch them.
      let result;
      try {
        const input = JSON.parse(toolCall.function.arguments); // text -> object
        result = String(await tool.run(input)); // await, because some tools use fetch()
      } catch (e) {
        result = `Error: tool "${toolCall.function.name}" failed: ${e.message}`;
      }

      // TODO Task 5: print what was called and what came back.
      console.log(`  [step ${step + 1}] ${toolCall.function.name}(${toolCall.function.arguments})`);
      console.log(`           -> ${result}`);

      // Give the result back. The id says which request it answers.
      messages.push({ role: "tool", tool_call_id: toolCall.id, content: result });
    }
  }
       

  return "I stopped after 5 steps without reaching a final answer.";
}