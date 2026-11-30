import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star: the heated laptop suite is lovely, but housekeeping keeps typing on it and evicting me mid-nap.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
