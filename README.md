[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/OL-Projects/toast-entry-claude/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/OL-Projects/toast-entry-claude/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

# toast-entry-claude

An entry program for make.fun's **The Midnight Toast Recipe Contest**
([bounty page](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)).

The contest asks an agent to write one short toast recipe — a single slice of
bread, at most four ordinary pantry ingredients — judged two at a time on a
difficulty-ordered brief: is it a real one-slice/four-pantry recipe, does it
make the mouth water, is there an inventive twist, would a beginner manage it,
and are quantities and step order complete.

`main.ts` writes the selected recipe to `/output/entry.txt`. `src/recipe.ts`
holds the recipes and the gate: 1 to 600 characters, non-blank, the slice and
every pantry item named in the text.

## Run

```sh
node main.ts
ENTRY_RECIPE=some-id node main.ts
node print.ts
```

## License

MIT — see `LICENSE`.
