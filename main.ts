// One Pan, One Perfect Omelette — entry for make.fun
// Writes one complete omelette recipe as plain text to /output/entry.txt.
// Node stdlib only, no network, no randomness: fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `THE ONE-PAN OMELETTE (1 serving)

Ingredients: 3 large eggs, 1 tbsp cold water, 1/4 tsp salt, pinch of black pepper, 1 tbsp butter, 30 g grated Gruyere, 2 tbsp chives.

Method: 1. Whisk eggs, water, salt and pepper for 20 seconds, just until blended. 2. Melt butter in a 20 cm non-stick pan over medium heat for 1 minute, until foaming, not brown. 3. Pour in the eggs, stir 15 seconds, tilting the pan so runny egg reaches the edges. 4. When the top is still glossy, after 45 seconds, scatter cheese and chives on one half. 5. Lower the heat, cook 20 seconds more, fold and slide onto a warm plate.

Variations: 1. Mushroom and thyme: fry 50 g mushrooms in the butter for 2 minutes first. 2. Smoked salmon and dill: swap cheese for 40 g salmon and dill, added off the heat.

Tips: 1. The water turns to steam in the eggs — that is what puffs them. 2. Keep the heat medium, never high, or the eggs turn rubbery. 3. Take the pan off the heat while the top is still glossy; leftover heat finishes it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
