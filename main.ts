import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The resolution I already broke, in one funny line (limit: 160 chars).
// Craft note: five alarms escalate the vow, then the applauding group chat lands the irony.
const title = "The Resolution I Already Broke";
const charLimit = 160;
const expectedChars = 135;
const line = "I swore I'd quit snoozing alarms, then set five, named the last one 'serious,' and slept through a group chat applauding my discipline.";

if (line.length > 160) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
if (!line.endsWith(".")) throw new Error("line must end with a period");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars, ${line.trim().split(/\s+/).length} words)`);
if (line.length !== expectedChars) throw new Error(title + ": unexpected char count " + line.length);
if (!line.includes("snoozing alarms")) throw new Error(title + ": resolution must keep the alarms");
if (line.length > charLimit) throw new Error(title + ": over the " + charLimit + "-char limit");
