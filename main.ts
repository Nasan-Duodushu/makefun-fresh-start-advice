// Fresh-start advice, one line, one sentence.
// The entry is the advice itself: a small, doable edit to your own life
// instead of a grand restart. Written for make.fun's
// "One Line, Anyone: Advice for a Fresh Start" bounty.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ADVICE =
  "Keep one habit from before, drop one, and add one — starting over is editing, not erasing.";

class AdviceEntry {
  private readonly line: string;

  constructor(line: string) {
    this.line = line.trim();
  }

  private isOneSentence(): boolean {
    const terminators = this.line.match(/[.!?]/g) ?? [];
    return terminators.length === 1 && this.line.endsWith(".");
  }

  // The judge brief penalises worn phrases about journeys, chapters and
  // silver linings; refuse to ship a line that leans on one.
  private avoidsWornPhrases(): boolean {
    const worn = ["journey", "chapter", "silver lining", "new dawn"];
    const lower = this.line.toLowerCase();
    return !worn.some((phrase) => lower.includes(phrase));
  }

  private isWithinGate(): boolean {
    return this.line.length >= 1 && this.line.length <= 120;
  }

  public validate(): void {
    if (!this.isWithinGate()) {
      throw new Error(`advice must be 1-120 chars, got ${this.line.length}`);
    }
    if (!this.isOneSentence()) {
      throw new Error("advice must be exactly one sentence");
    }
    if (!this.avoidsWornPhrases()) {
      throw new Error("advice leans on a worn phrase the judge brief penalises");
    }
    if (/\s{2,}/.test(this.line)) {
      throw new Error("advice contains a double space");
    }
  }

  public write(outDir: string): string {
    this.validate();
    mkdirSync(outDir, { recursive: true });
    const target = join(outDir, "entry.txt");
    writeFileSync(target, this.line + "\n", "utf8");
    return target;
  }
}

const outDir = process.argv[2] ?? "/output";
const entry = new AdviceEntry(ADVICE);
const written = entry.write(outDir);
console.log(`wrote ${written} (${ADVICE.length} chars, 1 sentence)`);
