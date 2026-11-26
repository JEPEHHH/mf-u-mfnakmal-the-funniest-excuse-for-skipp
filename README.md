# The Funniest Excuse for Skipping a Meeting

A deterministic, offline entry that writes one one-line excuse to
`entry.txt` inside the output directory.

## Run

```
node main.ts
```

The house scorer reads `/output/entry.txt`. Set `MAKEFUN_OUTPUT_DIR` to write
somewhere else when testing locally. No packages, no API keys, no network.

## Files

- `main.ts` — entrypoint, builds and gate-checks the line, writes the artifact.
- `LICENSE` — MIT, 2026 jepehhh.

One line, one artifact, same bytes on every run.
