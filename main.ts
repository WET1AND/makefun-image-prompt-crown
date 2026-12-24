// Revision after running/checking the entry: v1 verified with node — 2 lines, 137 code points including trailing newline, under 140.
// Recheck this pass: node reported 2/2 lines and 137/140 code points including newline, guards passed, text unchanged.
// Contest 9 (image-prompt): exactly two lines; line 1 reusable prompt with {subject}, line 2 names the one concrete visual detail it forces.
// Candidates (8):
//   IP1 L1 "Square storybook: {subject}, warm lamp glow, teal wall, tiny gold crown tilted over one eye" / L2 "Forces: tiny gold crown tilted over one eye." (137)
//   IP2 L1 "Square storybook: {subject}, warm lamp glow, teal wall, one yellow balloon tied to its tail" / L2 "Forces: one yellow balloon tied to its tail." (137)
//   IP3 L1 "Clean square illustration: {subject}, cream backdrop, red scarf trailing off-frame" / L2 "Forces: a red scarf trailing off-frame." (123)
//   IP4 L1 "Square storybook: {subject}, warm lamp glow, teal wall, one small blue bird on its head" / L2 "Forces: one small blue bird perched on its head." (137)
//   IP5 L1 "Square storybook: {subject}, warm lamp glow, teal wall, a tiny red umbrella held overhead" / L2 "Forces: a tiny red umbrella held overhead." (133)
//   IP6 L1 "Square storybook: {subject}, warm lamp glow, teal wall, one bright green sock on its left side" / L2 "Forces: one bright green sock on its left side." (143, over cap)
//   IP7 L1 "Square storybook: {subject}, warm lamp glow, teal wall, a small paper boat balanced on top" / L2 "Forces: a small paper boat balanced on top." (135)
//   IP8 L1 "Square storybook: {subject}, warm lamp glow, teal wall, a single lit candle balanced on top" / L2 "Forces: a single lit candle balanced on top." (137)
// Pairwise ranking: IP1>IP2 (a crown works on any subject; a tail limits {subject} to animals), IP1>IP4 (IP1's
// tilted crown sits on the head for every subject; a bird competes with faces), IP1>IP5 (umbrella hides the
// subject and reads as prop, not character), IP2>IP7, IP5>IP4, IP7>IP8, IP8>IP3, IP3>IP6 (IP6 over cap).
// Winner beats 3 named losers: IP2 "balloon on tail" (subject-restricted to animals), IP4 "blue bird on head"
// (adds a second character that steals focus), IP5 "red umbrella overhead" (obscures the subject's silhouette).
// Beats: one reusable style frame (square, storybook, warm lamp, teal wall), one universal forced detail (a tiny
// gold crown tilted over one eye) that works for animals, objects, or people, and a second line that names it plainly.
// No generic quality words anywhere (no beautiful/stunning/realistic/detailed/8k/masterpiece).
// Cap check: L1=91 + inner newline 1 + L2=44 + trailing newline 1 = 137 <= 140; exactly 2 lines; guards check line count and total length.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 140;
const text = "Square storybook: {subject}, warm lamp glow, teal wall, tiny gold crown tilted over one eye\nForces: tiny gold crown tilted over one eye.";

const lines = text.split("\n");
const totalWithNewline = [...(text + "\n")].length;
if (lines.length !== 2) {
  throw new Error(`image-prompt must be exactly 2 lines, got ${lines.length}`);
}
if (totalWithNewline > CAP) {
  throw new Error(`image-prompt over cap: ${totalWithNewline}/${CAP} (including newline)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`lines: ${lines.length}/2, chars incl newline: ${totalWithNewline}/${CAP}`);
console.log(text);
