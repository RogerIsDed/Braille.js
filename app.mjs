import fs from "fs";
import { brailleToBase64 } from "./braille.js";

const data = fs.readFileSync("data.txt", "utf-8");

const cleaned = data.replace(/\s/g, "");

const base64 = brailleToBase64(cleaned);

console.log("Base64 output:");
console.log(base64);

const plainText = Buffer.from(base64, "base64").toString("utf-8");

console.log("\nPlain text (ROT encrypted):");
console.log(plainText);

function rotDecode(text, shift) {
  return text.replace(/[a-z]/gi, (char) => {
    const base = char === char.toUpperCase() ? 65 : 97;
    return String.fromCharCode(
      ((char.charCodeAt(0) - base - shift + 26) % 26) + base
    );
  });
}

console.log("\nTrying all ROT shifts:\n");

for (let i = 0; i < 26; i++) {
  console.log(`ROT-${i}:`);
  console.log(rotDecode(plainText, i));
  console.log("\n-----------------\n");
}

