import { readFileSync, writeFileSync } from "node:fs";

const fileNames = [
  "file1.txt", "file2.txt", "file3.txt", "file4.txt", "file5.txt",
  "file6.txt", "file7.txt", "file8.txt", "file9.txt", "file10.txt"
];

const resultLines = [];

for (let i = 0; i < fileNames.length; i++) {
  const text = readFileSync("txt/" + fileNames[i], "utf-8");
  const lines = text.split(/\r?\n/);

  if (lines[lines.length - 1] === "") {
    lines.pop();
  }

  const numberOfLines = i + 1;

  for (let j = 0; j < numberOfLines && j < lines.length; j++) {
    resultLines.push(lines[j]);
  }
}

writeFileSync("result.txt", resultLines.join("\n"), "utf-8");