import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { loadCards } from "../app/lib/cards.js";

mkdirSync(resolve("app/lib"), { recursive: true });
writeFileSync(resolve("app/lib/cards-data.js"), `export const cards = ${JSON.stringify(loadCards())};\n`, "utf8");
