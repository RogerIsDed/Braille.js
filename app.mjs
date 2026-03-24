import fs from "fs";
import { brailleToBase64 } from "./braille.js";

const data = fs.readFileSync("data.txt", "utf-8");


const cleaned = data.replace(/\s/g, "");


const base64 = brailleToBase64(cleaned);

console.log("Base64 output:");
console.log(base64);
