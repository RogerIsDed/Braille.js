import fs from "fs";
import { brailleToBase64 } from "./braille.js";
import { rotDecode } from "./rot.js";

const data = fs.readFileSync("data.txt", "utf-8");

// Remove ONLY newlines, keep structure
const cleaned = data.replace(/\n/g, "").trim();

if (cleaned.length % 6 !== 0) {
  console.error("❌ Input length is not divisible by 6!");
}

const base64 = brailleToBase64(cleaned);

console.log("Base64 output:");
console.log(base64);

const plainText = Buffer.from(base64, "base64").toString("utf-8");

console.log("\nPlain text (ROT encrypted):");
console.log(plainText);


const finalText = rotDecode(plainText, 16);

console.log("\nFinal decoded text:");
console.log(finalText);

fs.writeFileSync("output.md", finalText);