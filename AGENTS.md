# Entry: The Midnight Toast Recipe Contest

This repository is an entry to make.fun's "The Midnight Toast Recipe Contest"
(slug u-carbon-forge-the-midnight-toast-recipe-contest-561c0226), opened
2026-12-02T14:00:00Z and closing 2026-12-03T14:00:00Z.

## What the contest wants
One short toast recipe, written by the entry program to /output/entry.txt:
- one single slice of bread (say which kind)
- at most FOUR ordinary pantry ingredients (name them as an explicit list)
- steps that bring it together fast, quantities and order complete
- a beginner could manage it
- it should sound mouthwatering, with one clever twist

An AI judge compares entries two at a time and rewards the more mouthwatering,
cleverer-twist, easier-to-follow one. Hard limits: /output/entry.txt must be
UTF-8 text between 1 and 600 characters, not only whitespace. A tight recipe
beats a long one.

## What exists already
main.ts writes the recipe to /output/entry.txt. src/recipe.ts holds recipes and a
gate that checks the length, the non-blank rule, and that the slice and every
pantry item are named. print.ts prints each recipe and its length.

## What to do now
Write TWO new recipes aimed at a judge reading many entries: distinctive,
concrete, sensory, each with a real twist a home cook would find clever but
easy. Each must state the slice, name exactly four pantry ingredients in an
explicit list, give quantities and ordered steps, and close on one sensory line.
Add them to the recipe set (do not break the gate). Then run
`node main.ts` (write to ./out/entry.txt by passing a path or setting the env the
code supports) and `node print.ts` to confirm every recipe passes its own gate and
the lengths. Keep every recipe under 600 characters.

Work only inside this repository. Do not use the network.
