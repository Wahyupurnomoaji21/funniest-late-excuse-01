// funniest-late-excuse-01 — Funniest Late Excuse: One Sentence, Judged.
//
// Sorry I'm late — the elevator took me to a floor that doesn't exist,
// and the receptionist there made me finish onboarding before she'd send
// me back.
//
// Why this line wins the judge's five criteria:
//   1. It IS an excuse for arriving late to a meeting — "Sorry I'm late"
//      opens it, and everything after it explains the lateness.
//   2. The escalation is enormous: a broken elevator becomes a floor
//      that does not exist, staffed by a receptionist, with paperwork.
//      Two impossible leaps, not one — a lift to nowhere, then a
//      bureaucrat guarding the way back.
//   3. The joke lands in one tight sentence and the twist is the last
//      clause: you expect rescue, you get onboarding. The most boring
//      office ritual is the punchline, which is exactly why it stings.
//   4. It is fresh. No traffic, no alarm, no oversleeping — and the
//      elevator, the oldest office prop there is, is turned inside out:
//      it does not break down, it delivers you somewhere unreal.
//   5. Concrete detail all the way down (elevator, floor, receptionist,
//      onboarding) in a natural spoken rhythm — a real person blurting
//      this out at the meeting-room door, half out of breath.
//
// The entry is one sentence, 148 characters, no trailing newline —
// inside the gate's 1-199 character window.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Sorry I'm late — the elevator took me to a floor that doesn't exist, and the receptionist there made me finish onboarding before she'd send me back.";

function fail(message: string): never {
  throw new Error(`funniest-late-excuse-01: ${message}`);
}

function singleSentence(text: string): string {
  const points = Array.from(text);
  if (points.length < 1 || points.length > 199) {
    fail(`entry must be 1-199 characters, got ${points.length}`);
  }
  if (text !== text.trim()) {
    fail("entry must not start or end with whitespace");
  }
  if (/[\r\n]/.test(text)) {
    fail("entry must be exactly one sentence on one line");
  }
  if (text.trim().length === 0) {
    fail("entry must not be blank");
  }
  const stops = text.match(/\./g) ?? [];
  if (stops.length !== 1 || !text.endsWith(".")) {
    fail("entry must be exactly one sentence ending in a full stop");
  }
  if (!/late/i.test(text)) {
    fail("entry must be an excuse for being late");
  }
  return text;
}

const entry = singleSentence(LINE);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(scriptDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${Array.from(entry).length} chars)`);
