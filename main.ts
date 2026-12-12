// The reviewer is the packet itself, so every verb happens to it:
// it gets boiled, it gets eaten, and it notices being thanked.
// The rating math at the end is the whole joke in miniature, a kind
// gesture scored down by what the gesture quietly admits.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★☆☆☆ Boiled at 2:17 a.m. and eaten from my own bag over a thesis due at nine, he whispered \"thank you\" — five stars for manners, minus three because I'm the only one he's thanked all week.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// the packet keeps its own ledger of small hours
