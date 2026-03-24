import fs from "fs";
import { brailleToBase64 } from "./braille.js";
import { rotDecode } from "./rot.js";

const data = fs.readFileSync("data.txt", "utf-8");

const cleaned = data.replace(/\s/g, "");

const base64 = brailleToBase64(cleaned);

console.log("Base64 output:");
console.log(base64);

const plainText = Buffer.from(base64, "base64").toString("utf-8");

console.log("\nPlain text (ROT encrypted):");
console.log(plainText);

const finalText = rotDecode(plainText, 5);

console.log("\nFinal decoded text:");
console.log(finalText);
