import test from "node:test";
import assert from "node:assert";
import { rotDecode } from "../rot.js";

test("should decode ROT-17 example", () => {
  const input = "kyv";
  const result = rotDecode(input, 17);
  assert.strictEqual(result, "the");
});
