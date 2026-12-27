import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputFileName = readdirSync("/input")[0];
const inputText = readFileSync("/input/" + inputFileName, "utf8");

const outputText = inputText.replace(
  /[A-Za-z]/g,
  (letter) => String.fromCharCode(letter.charCodeAt(0) ^ 32)
);

const outputFileName = inputFileName.slice(0, -3) + ".out";
writeFileSync("/output/" + outputFileName, outputText);
