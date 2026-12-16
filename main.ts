import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Blue Kitchen (inspired-by, not genuine Bleu de Chanel) - makes 50.0 g
Essential oils, weighed on a 0.1 g kitchen scale:
Top: lemon 1.4 g, mint 0.4 g.
Heart: grapefruit 1.2 g, ginger 0.8 g.
Base: cedarwood 1.8 g, sandalwood 1.4 g, incense 0.5 g.
Plus 42.5 g perfumer's alcohol. Oils 7.5 g + alcohol 42.5 g = 50.0 g.
1) In a clean dark-glass bottle, add the base oils, then heart, then top.
2) Pour in the alcohol slowly, cap, and shake for 30 seconds.
3) Macerate cool and dark for 14 days, shaking daily for the first 7, then rest 2 days before use. Store in the same dark cupboard.
Patch test: dab 1 drop on your inner elbow, wait 24 hours; do not use if red or itchy. Keep from flames and broken skin; avoid strong sun on sprayed skin (citrus).
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
