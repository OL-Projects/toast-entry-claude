/**
 * Write one Midnight Toast Contest recipe to the entry file.
 * Recipes and their checks live in src/recipe.ts. The first recipe is the
 * default; ENTRY_RECIPE selects another, and ENTRY_OUT changes the output path
 * from /output/entry.txt for local runs.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { RECIPES, renderById } from './src/recipe.ts';

export const OUTPUT_PATH = '/output/entry.txt';
export const DEFAULT_RECIPE = RECIPES[0].id;

export function writeEntry(id: string = process.env.ENTRY_RECIPE ?? DEFAULT_RECIPE, path: string = OUTPUT_PATH) {
  const text = renderById(id);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, 'utf8');
  return text;
}

const outputPath = process.env.ENTRY_OUT ?? OUTPUT_PATH;
const written = writeEntry(process.env.ENTRY_RECIPE ?? DEFAULT_RECIPE, outputPath);
console.log(`wrote ${written.length} characters to ${outputPath}`);
