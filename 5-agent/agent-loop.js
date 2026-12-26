// THE AGENT LOOP. Right now it is demo 4: ONE round of tool calling.
// Tasks 1 to 5 turn it into a real loop. Read ISSUES.md.

import { callLLM } from "../llm.js";

// messages: the conversation so far. tools: what load-tools.js gives back.
// callModel is callLLM, unless a test swaps in a fake model.
// Gives back the model's final answer as text.
export async function runAgent(messages, tools, callModel = callLLM) {
  const definitions = tools.map((tool) => tool.definition); // what the model reads
  const byName = Object.fromEntries(
    tools.map((tool) => [tool.definition.function.name, tool]),
  ); // "calculator" -> the calculator tool

  // TODO Task 1: repeat these steps until the reply has no tool_calls,
  // and stop after MAX_STEPS = 5 rounds.
  const reply = await callModel(messages, definitions);
  messages.push(reply);
  if (!reply.tool_calls) return reply.content;

  // TODO Task 2: this only runs the FIRST tool call. Run all of them.
  const toolCall = reply.tool_calls[0];

  // TODO Task 3: what if the model asks for a tool we don't have?
  const tool = byName[toolCall.function.name];

  // TODO Task 4: JSON.parse and tool.run can both throw. Catch them.
  const input = JSON.parse(toolCall.function.arguments); // text -> object
  const result = await tool.run(input); // await, because API tools are async

  // TODO Task 5: print a trace line for the call and for the result.
  messages.push({ role: "tool", tool_call_id: toolCall.id, content: result });

  const answer = await callModel(messages, definitions);
  messages.push(answer);
  return answer.content;
}
