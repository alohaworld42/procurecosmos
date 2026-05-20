import fs from 'node:fs';
import path from 'node:path';
import { ingredient, type Ingredient } from '@/lib/schemas/ingredient';

const INGREDIENTS_DIR = path.join(process.cwd(), 'content', 'ingredients');

let cache: Ingredient[] | null = null;

function loadAll(): Ingredient[] {
  if (cache) return cache;
  if (!fs.existsSync(INGREDIENTS_DIR)) {
    cache = [];
    return cache;
  }
  const files = fs
    .readdirSync(INGREDIENTS_DIR)
    .filter((f) => f.endsWith('.json'));
  cache = files.map((file) => {
    const raw = fs.readFileSync(path.join(INGREDIENTS_DIR, file), 'utf8');
    return ingredient.parse(JSON.parse(raw));
  });
  return cache;
}

export function getAllIngredients(): Ingredient[] {
  return loadAll();
}

export function getIngredientBySlug(slug: string): Ingredient | undefined {
  return loadAll().find((i) => i.slug === slug);
}

export function getIngredientSlugs(): string[] {
  return loadAll().map((i) => i.slug);
}
