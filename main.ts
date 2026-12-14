// The Funniest One-Line Excuse for Being Late
// One line, max 200 characters, something you'd actually send.

const entry: string = "Sorry I'm late — my alarm went off, I just didn't.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length === 0 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

validate(entry);

try {
  const fs = await import("node:fs");
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  // /output may not exist in a local checkout; printing is enough there.
}

console.log(entry);
