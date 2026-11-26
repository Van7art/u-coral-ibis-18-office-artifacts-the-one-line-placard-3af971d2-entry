// u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2 — variant vC
// Writes exactly one museum placard, 180 characters or fewer, for an ordinary
// office object treated as an ancient artifact, to /output/entry.txt.
// Deterministic, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Microwave, Chamber of Reheating, c. 2017. Steel, filament. Priests placed offerings inside and, after three beeps, received them warm but somehow angrier. On loan from Facilities.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
