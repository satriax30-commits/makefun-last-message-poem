// "Drafts: 2:47 a.m. — Unsent to Mara"
// make.fun bounty: A Poem for the Last Message You Never Sent
// (u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
//
// Writes ONE poem, in English, to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, stdlib only.
// The poem was drafted and shaped with AI (see STRATEGY.md); this program
// is the delivery mechanism the bounty asks for.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const POEM = `I typed it at 2:47 a.m.
I miss you — then deleted the you,
then the miss, and stopped.
The cursor kept blinking after I,
and the screen went dark on my face.

Your number is still saved as Mara,
three years after the last call lasted
eleven minutes and ended with rain
on a bus-stop roof in October.

I wrote: the plant you left is alive.
It grew four new leaves this spring.
I water it on Sundays now.
It doesn't know you're gone.

I wrote: I saw your coat in a shop window,
navy, the one with the torn pocket.
I stood there long enough
for the shop lights to go out.

I never wrote: come back.
I never wrote: I'm sorry.
The draft is still there —
one word, left over from 2:47.
I.
`;

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, POEM, "utf8");
console.log(`wrote ${POEM.length} chars to ${outPath}`);
