import fs from "fs";

const data = fs.readFileSync("data.txt", "utf-8");

console.log(data);
