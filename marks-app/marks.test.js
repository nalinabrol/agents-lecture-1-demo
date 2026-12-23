import test from "node:test";
import assert from "node:assert";
import { average } from "./marks.js";

test("average of 80, 90 and 100 is 90", () => {
  assert.equal(average([80, 90, 100]), 90);
});
