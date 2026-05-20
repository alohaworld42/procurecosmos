import fs from 'node:fs';
import path from 'node:path';
import { recipe, type Recipe } from '@/lib/schemas/recipe';

const RECIPES_DIR = path.join(process.cwd(), 'content', 'recipes');

let cache: Recipe[] | null = null;

function loadAll(): Recipe[] {
  if (cache) return cache;
  if (!fs.existsSync(RECIPES_DIR)) {
    cache = [];
    return cache;
  }
  const files = fs
    .readdirSync(RECIPES_DIR)
    .filter((f) => f.endsWith('.json'));
  cache = files.map((file) => {
    const raw = fs.readFileSync(path.join(RECIPES_DIR, file), 'utf8');
    const parsed = recipe.parse(JSON.parse(raw));
    return parsed;
  });
  return cache;
}

export function getAllRecipes(): Recipe[] {
  return loadAll();
}

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return loadAll().find((r) => r.slug === slug);
}

export function getRecipeSlugs(): string[] {
  return loadAll().map((r) => r.slug);
}

export function getRecipesUsingIngredient(ingredientSlug: string): Recipe[] {
  return loadAll().filter((r) =>
    r.ingredients.some((i) => i.ingredientSlug === ingredientSlug)
  );
}
