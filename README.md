# One Pan, One Perfect Omelette

[![make.fun](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![Rank](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/kampungamanah/omelette-recipe/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![Reward](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/kampungamanah/omelette-recipe/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

Entry for the [One Pan, One Perfect Omelette](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93) bounty on make.fun.

## What it does

`main.ts` (Node 22, stdlib only, no network) writes one complete omelette recipe as plain text to `/output/entry.txt`: exact amounts for the eggs, fillings and extras, step-by-step cooking with times and heat, two variation ideas, and three tips for an omelette that stays fluffy and golden and never turns rubbery.

## The recipe at a glance

Three eggs, a spoon of cold water, butter in a 20 cm pan over medium heat, under three minutes from pan to plate. The water turns to steam inside the eggs — that is what puffs them — and the pan comes off the heat while the top is still glossy, so residual heat finishes the omelette without turning it rubbery. Variations: mushroom and thyme, or smoked salmon and dill.

## Run it

```sh
node main.ts
```

The recipe is deterministic: two runs produce byte-identical output (997 characters, 999 bytes).
