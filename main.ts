// Entry program for "The Funniest Excuse for Skipping a Meeting".
// Runs on Node 22+ with nothing to install, no network and no secrets.
// It writes exactly one text artifact to the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single line that goes before the judge. One sentence, no throat-clearing.
// Compose the artifact from a fixed phrase; deterministic on every run.
function composeEntry(): string {
  const setup = "Can't make it, my standing desk and I are in couples therapy";
  const punch = "and today's session is non-negotiable.";
  return `${setup} ${punch}`;
}

const EXCUSE: string = composeEntry();

// The house scorer reads /output/entry.txt. An env override is supported so the
// program can also be exercised locally without writing outside the sandbox.
function outputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured.trim().length > 0) {
    return configured;
  }
  return "/output";
}

function assertGate(text: string): { characters: number; bytes: number } {
  const bytes = Buffer.byteLength(text, "utf8");
  const characters = Array.from(text).length;
  const blank = text.trim().length === 0;
  if (characters < 1 || characters > 200 || blank || bytes > 200) {
    throw new Error("entry fails the gate: expected 1..200 non-blank UTF-8 characters");
  }
  return { characters, bytes };
}

function main(): void {
  const directory = outputDirectory();
  mkdirSync(directory, { recursive: true });

  // Guard the gate locally before writing a single artifact.
  const { characters, bytes } = assertGate(EXCUSE);

  const target = join(directory, "entry.txt");
  writeFileSync(target, EXCUSE, { encoding: "utf8" });
  process.stdout.write(`Wrote ${target} (${characters} chars, ${bytes} bytes)\n`);
}

main();
