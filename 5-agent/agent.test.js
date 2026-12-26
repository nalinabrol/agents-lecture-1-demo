// AUTOMATIC CHECKS.   npm run 5-test
// No model needed: a fake model gives back replies we wrote in advance.
// The "Task N" tests fail until you finish that task. That is expected.

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { loadTools } from "./load-tools.js";
import { runAgent } from "./agent-loop.js";

const tools = await loadTools();

// A fake tool call, shaped like the ones the real model sends.
function call(id, name, args) {
  const text = typeof args === "string" ? args : JSON.stringify(args);
  return { id, type: "function", function: { name, arguments: text } };
}

// A fake model: gives back the next reply from the list on each call.
function fakeModel(replies) {
  const model = async () => {
    model.calls++;
    return replies[Math.min(model.calls - 1, replies.length - 1)];
  };
  model.calls = 0;
  return model;
}
const answer = (content) => ({ role: "assistant", content });
const asks = (...toolCalls) => ({ role: "assistant", content: null, tool_calls: toolCalls });
const toolMessages = (messages) => messages.filter((m) => m.role === "tool");

// ---- Every tool ----
for (const tool of tools) {
  test(`tool ${tool.file}: has a definition and a run function`, () => {
    assert.equal(tool.definition?.type, "function");
    assert.equal(tool.definition.function.name + ".js", tool.file, "the name must match the file name");
    assert.ok(tool.definition.function.description, "write a description");
    assert.equal(typeof tool.run, "function");
  });
}

test("calculator works", () => {
  const calculator = tools.find((t) => t.file === "calculator.js");
  assert.equal(calculator.run({ a: 12, b: 8, operation: "multiply" }), "96");
  assert.match(calculator.run({ a: 1, b: 0, operation: "divide" }), /^Error/);
});

// ---- The agent loop ----
test("Task 1: keeps looping until the model answers", async () => {
  const model = fakeModel([
    asks(call("1", "calculator", { a: 12, b: 8, operation: "multiply" })),
    asks(call("2", "calculator", { a: 96, b: 50, operation: "add" })),
    answer("146"),
  ]);
  const messages = [{ role: "user", content: "(12 x 8) + 50?" }];
  assert.equal(await runAgent(messages, tools, model), "146");
  assert.equal(model.calls, 3);
});

test("Task 1: stops after MAX_STEPS", async () => {
  const model = fakeModel([asks(call("1", "calculator", { a: 1, b: 1, operation: "add" }))]);
  const result = await runAgent([{ role: "user", content: "loop forever" }], tools, model);
  assert.equal(typeof result, "string", "give back a message when the limit is reached");
  assert.ok(model.calls <= 6, `the model was called ${model.calls} times`);
});

test("Task 2: runs every tool call in one reply", async () => {
  const model = fakeModel([
    asks(
      call("a", "calculator", { a: 5, b: 3, operation: "add" }),
      call("b", "calculator", { a: 6, b: 7, operation: "multiply" }),
    ),
    answer("8 and 42"),
  ]);
  const messages = [{ role: "user", content: "5+3 and 6*7?" }];
  await runAgent(messages, tools, model);
  const results = toolMessages(messages);
  assert.deepEqual(results.map((m) => m.tool_call_id), ["a", "b"]);
  assert.deepEqual(results.map((m) => m.content), ["8", "42"]);
});

test("Task 3: a tool that doesn't exist gives an error, not a crash", async () => {
  const model = fakeModel([asks(call("1", "fly_to_moon", {})), answer("Sorry")]);
  const messages = [{ role: "user", content: "Fly me to the moon" }];
  await runAgent(messages, tools, model);
  const [result] = toolMessages(messages);
  assert.match(result.content, /^Error: there is no tool named "fly_to_moon"/);
  assert.match(result.content, /calculator/, "list the real tools");
});

test("Task 4: broken JSON gives an error, not a crash", async () => {
  const model = fakeModel([asks(call("1", "calculator", "{a: 1, b:")), answer("Sorry")]);
  const messages = [{ role: "user", content: "1+1" }];
  await runAgent(messages, tools, model);
  const [result] = toolMessages(messages);
  assert.match(result.content, /^Error/);
});

test("Task 4: a tool that crashes gives an error, not a crash", async () => {
  const explode = {
    definition: { type: "function", function: { name: "explode", description: "Always fails" } },
    run: () => { throw new Error("boom"); },
  };
  const model = fakeModel([asks(call("1", "explode", {})), answer("Sorry")]);
  const messages = [{ role: "user", content: "explode" }];
  await runAgent(messages, [explode], model);
  const [result] = toolMessages(messages);
  assert.equal(result.content, 'Error: tool "explode" failed: boom');
});

// ---- Task 15, only once tools/read_note.js exists ----
const hasReadNote = existsSync(new URL("./tools/read_note.js", import.meta.url));
test("Task 15: read_note reads notes and refuses everything else", { skip: !hasReadNote }, async () => {
  const { run } = await import("./tools/read_note.js");
  assert.match(await run({ fileName: "welcome.txt" }), /Welcome/);
  assert.match(await run({}), /welcome\.txt/, "with no file name, list the notes");
  for (const fileName of ["../../.env", "../agent.js", "/etc/passwd", "notes.md"]) {
    assert.match(await run({ fileName }), /^Error/, `${fileName} must be refused`);
  }
});
