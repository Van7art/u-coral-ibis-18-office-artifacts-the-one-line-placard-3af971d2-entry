// u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2 — variant vA
// Writes exactly one museum placard, 180 characters or fewer, for an ordinary
// office object treated as an ancient artifact, to /output/entry.txt.
// Deterministic, no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Stapler, Ritual Binding Device, c. 2019. Pressed steel, dried ink. Used in the Rite of the Quarterly Report to bind nineteen pages into one unarguable truth. Donated by Accounts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
