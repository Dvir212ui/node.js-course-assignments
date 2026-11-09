// layan 
// dvir 
import { readFileSync, writeFileSync } from "node:fs";

// List the ten input files in the order they should be processed.
const fileNames = [
  "file1.txt", "file2.txt", "file3.txt", "file4.txt", "file5.txt",
  "file6.txt", "file7.txt", "file8.txt", "file9.txt", "file10.txt"
];

// Collect the lines that will be written to the output file.
const resultLines = [];

for (let i = 0; i < fileNames.length; i++) {
  // Read the current file from the txt folder and split it into lines.
  const text = readFileSync("txt/" + fileNames[i], "utf-8");
  const lines = text.split(/\r?\n/);

  // Remove the empty item produced by a final newline or an empty file.
  if (lines[lines.length - 1] === "") {
    lines.pop();
  }

  // The index starts at 0, so file1 needs 1 line, file2 needs 2, and so on.
  const numberOfLines = i + 1;

  // Copy up to the requested number of lines, stopping if the file runs out.
  for (let j = 0; j < numberOfLines && j < lines.length; j++) {
    resultLines.push(lines[j]);
  }
}

// Join the collected lines with newline characters and save them to result.txt.
writeFileSync("result.txt", resultLines.join("\n"), "utf-8");