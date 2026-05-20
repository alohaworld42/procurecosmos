import fs from 'node:fs';
import path from 'node:path';
import { recipe } from '../src/lib/schemas/recipe';
import { ingredient } from '../src/lib/schemas/ingredient';
import { supplierRegistry } from '../src/lib/schemas/supplier';

const ROOT = process.cwd();
const RECIPES = path.join(ROOT, 'content', 'recipes');
const INGREDIENTS = path.join(ROOT, 'content', 'ingredients');
const REGISTRY = path.join(ROOT, 'content', 'suppliers', 'registry.json');

let errors = 0;

function check<T>(label: string, fn: () => T): T | undefined {
  try {
    const value = fn();
    console.log(`  ok  ${label}`);
    return value;
  } catch (err) {
    errors += 1;
    console.error(`  FAIL ${label}`);
    if (err instanceof Error) console.error(`       ${err.message}`);
    return undefined;
  }
}

function listJson(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
}

console.log('Validating suppliers registry…');
const registry = check('suppliers/registry.json', () =>
  supplierRegistry.parse(JSON.parse(fs.readFileSync(REGISTRY, 'utf8')))
);

console.log('\nValidating ingredients…');
const ingredients = listJson(INGREDIENTS).map((file) => {
  return check(`ingredients/${file}`, () =>
    ingredient.parse(JSON.parse(fs.readFileSync(path.join(INGREDIENTS, file), 'utf8')))
  );
});

console.log('\nValidating recipes…');
const recipes = listJson(RECIPES).map((file) => {
  return check(`recipes/${file}`, () =>
    recipe.parse(JSON.parse(fs.readFileSync(path.join(RECIPES, file), 'utf8')))
  );
});

console.log('\nCross-referencing…');
const ingredientSlugs = new Set(ingredients.flatMap((i) => (i ? [i.slug] : [])));
const supplierKeys = new Set(registry ? Object.keys(registry) : []);

for (const ing of ingredients) {
  if (!ing) continue;
  for (const s of ing.suppliers) {
    if (!supplierKeys.has(s.supplierKey)) {
      errors += 1;
      console.error(
        `  FAIL ingredient '${ing.slug}' references unknown supplier '${s.supplierKey}'`
      );
    }
  }
}

for (const r of recipes) {
  if (!r) continue;
  for (const ri of r.ingredients) {
    if (!ingredientSlugs.has(ri.ingredientSlug)) {
      errors += 1;
      console.error(
        `  FAIL recipe '${r.slug}' references unknown ingredient '${ri.ingredientSlug}'`
      );
    }
  }
}

if (errors > 0) {
  console.error(`\n${errors} validation error(s).`);
  process.exit(1);
}
console.log('\nAll content valid.');
