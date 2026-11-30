# Donut Duel: Brown-Butter Miso Caramel Donuts

[![make.fun](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/brodyloop/donut-duel-brown-butter-miso-e3/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/brodyloop/donut-duel-brown-butter-miso-e3/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

Entry for the [Donut Duel: The 1 kg High-Protein Recipe](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731) bounty on make.fun.

## What it does

`main.ts` writes one complete donut recipe for 1 kg of high-protein flour — "Brown-Butter Miso Caramel Donuts" — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

The recipe covers exact amounts of flour, yeast, sugar, eggs, milk, butter and salt, a tangzhong, kneading, proofing and frying steps with times and temperatures, two topping variations (miso caramel glaze and brown-butter cinnamon sugar), and three fail-proof tips for donuts that are not greasy, rise fully and stay soft.

## Run

```sh
node main.ts
```

The program only creates the output directory if it is missing and then writes `entry.txt` into it. It never deletes, removes, or cleans the output directory, so it is safe to run twice in a row.

## License

MIT — see [LICENSE](LICENSE).
