import test from "node:test";
import assert from "node:assert";
import { rotDecode } from "../rot.js";

test("should decode ROT-16 example", () => {
  const input = "jxu"; // "the" shifted by 16
  const result = rotDecode(input, 16);
  assert.strictEqual(result, "the");
});
