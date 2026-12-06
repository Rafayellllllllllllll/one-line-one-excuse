// Writes one game-studio delay excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "We delayed the game again because QA found the final boss had watched last week's trailer, learned the new patch, and filed a balance ticket under a player's name.");
