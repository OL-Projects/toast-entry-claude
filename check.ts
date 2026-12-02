import { GATE_MAX, GATE_MIN, RECIPES, renderRecipe } from './src/recipe.ts';

let failed = false;
for (const recipe of RECIPES) {
  try {
    const text = renderRecipe(recipe);
    const names = recipe.pantry.map((item) => item.name);
    const missing = names.filter((name) => !text.includes(name));
    const chars = text.length;
    console.log(`${recipe.id}: slice=${recipe.slice}; pantry=${names.join(', ')}; chars=${chars}`);
    if (!text.trim() || chars < GATE_MIN || chars > GATE_MAX || names.length !== 4 || missing.length) {
      failed = true;
      console.error(`${recipe.id}: invalid entry${missing.length ? `; missing: ${missing.join(', ')}` : ''}`);
    }
  } catch (error) {
    failed = true;
    console.error(`${recipe.id}: ${error instanceof Error ? error.message : String(error)}`);
  }
}
if (failed) process.exitCode = 1;
