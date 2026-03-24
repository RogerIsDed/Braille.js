import test from "node:test";
import assert from "node:assert";
import { brailleToBase64 } from "../braille.js";

test("should decode braille 'a'", () => {
  const result = brailleToBase64("100000");
  assert.strictEqual(result, "a");
});

test("should decode braille 'b'", () => {
  const result = brailleToBase64("110000");
  assert.strictEqual(result, "b");
});

test("should decode braille 'c'", () => {
  const result = brailleToBase64("100100");
  assert.strictEqual(result, "c");
});

test("should decode number 1", () => {
  const result = brailleToBase64("001111100000");
  assert.strictEqual(result, "1");
});
