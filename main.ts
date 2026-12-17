import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = `My own inspired-by blend from the public notes — rich mahogany, black teakwood, dark oak, frosted lavender — not the original formula. First-timer maker notes for one soy candle.

You need: a dry 200 ml jar, about 75 mm across; 170 g soy wax; 17 g fragrance total (10% of the wax): mahogany 6 g, black teakwood 5 g, dark oak 4 g, frosted lavender 2 g; one CD12 cotton wick sized for a 70-75 mm jar. Total pour: 187 g.

Melt, mix, pour — in that order:
1. Stick the wick dead centre in the dry jar.
2. Melt the wax in a bain-marie to 75°C.
3. Off the heat, cool to 65°C, add all the fragrance, stir gently for 2 minutes so it binds evenly.
4. Pour slowly at 55-60°C; straighten the wick and keep it centred while the top sets.
5. Leave undisturbed for 24 hours, then cure for 10 days before the first burn — patience pays in scent.

Safety: trim the wick to 5 mm before every burn, never burn over 4 hours at a time, and never leave it unattended.
`;

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
