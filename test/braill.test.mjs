import test from "node:test";
import assert from "node:assert";
import { brailleToBase64 } from "../braille.js";

test("should decode braille 'a'", () => {
  const result = brailleToBase64("100000");
  assert.strictEqual(result, "a");
});
