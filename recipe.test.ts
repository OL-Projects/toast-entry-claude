import test from 'node:test';
import assert from 'node:assert/strict';
import { RECIPES, renderRecipe } from './src/recipe.ts';

test('every entry renders one slice, four quantified pantry items, ordered steps, and a finish', () => {
  assert.equal(RECIPES.length, 10);
  for (const recipe of RECIPES) {
    assert.equal(recipe.pantry.length, 4, recipe.id);
    for (const item of recipe.pantry) {
      assert.ok(item.quantity && item.name, recipe.id);
    }
    const text = renderRecipe(recipe);
    assert.ok(text.startsWith(`One slice of ${recipe.slice}. Pantry (4): `), recipe.id);
    assert.match(text, / 1\) .+ 2\) /, recipe.id);
    assert.ok(text.endsWith(recipe.finish), recipe.id);
    assert.ok(text.length >= 1 && text.length <= 600, recipe.id);
  }
});

test('sesame crackle stays compact enough to read quickly', () => {
  const recipe = RECIPES.find((r) => r.id === 'sesame-crackle');
  assert.ok(recipe);
  const text = renderRecipe(recipe);
  assert.ok(text.length >= 470 && text.length <= 520, `got ${text.length}`);
});
