// u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2 — variant vB
// Writes exactly one museum placard, 180 characters or fewer, for an ordinary
// office object treated as an ancient artifact, to /output/entry.txt.
// Deterministic, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sticky Note, Fragment of the Lost To-Do Liturgy, c. 2021. Paper, adhesive, faded blue ink. Inscribed 'call Dave' - a prayer whose god never answered. Gift of the Third Floor.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
