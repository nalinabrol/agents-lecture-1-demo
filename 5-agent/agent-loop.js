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

  // TODO Task 1: repeat the steps below until the reply has no tool_calls.
  // Stop after MAX_STEPS = 5 rounds, so it can never loop forever.

  // Ask the model.
  const reply = await callModel(messages, definitions);
  messages.push(reply);

  // No tool asked for? Then this is the answer.
  if (!reply.tool_calls) {
    return reply.content;
  }

  // TODO Task 2: this only runs the FIRST tool call. Run all of them.
  const toolCall = reply.tool_calls[0];

  // TODO Task 3: what if the model asks for a tool we don't have?
  const tool = byName[toolCall.function.name];

  // Parse the tool arguments and run the tool safely so one bad step never crashes the agent.
  let input;
  let result;
  let parsed = false;

  try {
    input = JSON.parse(toolCall.function.arguments); // text -> object
    parsed = true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    result = 'Error: invalid JSON arguments for "' + toolCall.function.name + '": ' + message;
  }

  if (parsed) {
    try {
      const output = await tool.run(input); // await, because some tools use fetch()
      result = String(output);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      result = 'Error: tool "' + toolCall.function.name + '" failed: ' + message;
    }
  }

  // TODO Task 5: print what was called and what came back.

  // Give the result back. The id says which request it answers.
  messages.push({ role: "tool", tool_call_id: toolCall.id, content: result });

  // Ask again, so the model can use the result in its answer.
  const answer = await callModel(messages, definitions);
  messages.push(answer);
  return answer.content;
}
