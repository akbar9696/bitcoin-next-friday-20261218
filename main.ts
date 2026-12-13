import { mkdirSync, writeFileSync } from "node:fs";

// One exact Friday price, one dated reason: the Dec 18 options expiry.
mkdirSync("/output", { recursive: true });

const line =
  "BTC $51,850 on Friday Dec 18: $2.33B in options expire at 08:00 UTC with $52,000 max pain, so expiry hedging pulls spot toward that strike.";

writeFileSync("/output/entry.txt", line + "\n", "utf8");
