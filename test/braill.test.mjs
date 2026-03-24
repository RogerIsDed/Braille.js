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

test("should decode numbers 1-9", () => {
  const input =
    "001111" + // number sign
    "100000" + // a → 1
    "110000" + // b → 2
    "100100" + // c → 3
    "100110" + // d → 4
    "100010" + // e → 5
    "110100" + // f → 6
    "110110" + // g → 7
    "110010" + // h → 8
    "010100"; // i → 9

  const result = brailleToBase64(input);
  assert.strictEqual(result, "123456789");
});

test("should decode multiple numbers in sequence", () => {
  const input =
    "001111" + // number sign
    "100000" + // 1
    "110000" + // 2
    "100100"; // 3

  const result = brailleToBase64(input);
  assert.strictEqual(result, "123");
});

test("should decode letters after numbers when separated", () => {
  const input =
    "001111" + // number sign
    "100000" + // 1
    "110000" + // 2
    "100100" + // 3
    "000000" + // space (acts as separator)
    "100000"; // a

  const result = brailleToBase64(input);
  assert.strictEqual(result, "123 a");
});

test("should decode capital letter A", () => {
  const input =
    "000001" + // capital indicator
    "100000"; // a

  const result = brailleToBase64(input);
  assert.strictEqual(result, "A");
});

test("should decode punctuation", () => {
  const input =
    "100000" + // a
    "010000" + // ,
    "000000" + // space
    "100000" + // a
    "010011"; // .

  const result = brailleToBase64(input);
  assert.strictEqual(result, "a, a.");
});