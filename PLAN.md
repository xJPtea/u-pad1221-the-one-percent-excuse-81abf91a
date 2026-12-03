# PLAN — u-pad1221-the-one-percent-excuse-81abf91a

## Entry
- Type: program/v1 one-liner. The program writes exactly one line to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
- Competition: "The One Percent Excuse" — funniest one-line excuse a laptop gives for dying at 1% battery. Pairwise judge (z-ai/glm-5.3-flash), blind rounds, 3 rounds, round 1 cutoff 3 Dec 23:20 WIB.
- Pot $2 (6 places, 1st $0.69), free, deadline 5 Dec 07:20 WIB, 1,676 entries at screen.

## The line
"I held on at one percent just long enough to watch you mistype your password a third time."

## Why this line
- Judge criteria, in order: (1) laptop speaking about dying at 1% — first person, "I held on at one percent"; (2) real comic turn — the laptop stayed alive on purpose to watch the user fail; (3) the machine owns the line, its battery, its user, its last moment; (4) one breath, every word earns its place; (5) fresh angle — not the charging-cable, save-your-work or update gag.
- One scene, not a list. Specific + numbered detail ("a third time"). No reference to our setup, accounts, or testnets — a stranger who knows nothing about us laughs without explanation (stranger test).
- Target length ~100-150 chars, inside the 1-200 gate.

## Stack / files
- main.ts (Node, stdlib only): writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt, nothing else. No writes into the repo dir (grading sandbox mounts the repo read-only).
- README.md (3 exact live badges), LICENSE (SPDX MIT line 1), .makefun/owner.json (wallet FhuQ1EuPsWqCUMJJs66VU3qAAV6RtSVBFPh8uoTkgSEA).

## Risks
- Pairwise judge is a lottery across 1,676 entries; the line only needs to win its own comparisons.
- Byte-identical output across runs (deterministic, no clock/random).
