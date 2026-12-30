import { test } from "node:test";
import assert from "node:assert/strict";
import { run } from "./tools/text_stats.js";

test("counts words, characters and sentences", () => {
  assert.deepEqual(JSON.parse(run({ text: "The quick brown fox jumps over the lazy dog." })), {
    words: 9, characters: 44, sentences: 1,
  });
});

test("handles whitespace, punctuation and empty input", () => {
  assert.deepEqual(JSON.parse(run({ text: " Hi!  Bye?? " })), { words: 2, characters: 12, sentences: 2 });
  assert.deepEqual(JSON.parse(run({ text: "" })), { words: 0, characters: 0, sentences: 0 });
  assert.match(run(null), /^Error:/);
  assert.match(run({ text: 42 }), /^Error:/);
});
