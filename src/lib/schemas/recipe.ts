import { z } from 'zod';
import { bilingual, isoDate, slugString } from './common';

export const recipeCategory = z.enum([
  'skincare',
  'haircare',
  'oralcare',
  'nasalcare',
  'deodorant',
  'other',
]);

export const recipeDifficulty = z.enum(['easy', 'medium', 'advanced']);
export const safetyLevel = z.enum(['info', 'caution', 'critical']);

export const recipeIngredient = z.object({
  ingredientSlug: slugString,
  amount: z.number().positive(),
  unit: z.enum(['g', 'mg', 'ml', 'drops', 'pct']),
  note: bilingual.optional(),
});

export const recipe = z.object({
  slug: slugString,
  version: z.literal(1),
  title: bilingual,
  summary: bilingual,
  category: recipeCategory,
  difficulty: recipeDifficulty,
  prepTimeMinutes: z.number().int().positive(),
  yield: z.object({
    amount: z.number().positive(),
    unit: z.enum(['ml', 'g', 'pcs']),
  }),
  shelfLifeDays: z.number().int().positive(),
  storage: bilingual,
  equipment: z.array(bilingual).default([]),
  ingredients: z.array(recipeIngredient).min(1),
  steps: z.array(bilingual).min(1),
  safety: z.object({
    level: safetyLevel,
    notMedicalAdvice: z.literal(true),
    warnings: z.array(bilingual).default([]),
    sterility: z
      .object({ required: z.boolean(), note: bilingual })
      .optional(),
    pH: z
      .object({ target: z.number(), tolerance: z.number().nonnegative() })
      .optional(),
    allergens: z.array(z.string()).optional(),
    contraindications: z.array(bilingual).optional(),
  }),
  sources: z
    .array(z.object({ label: z.string().min(1), url: z.string().url() }))
    .default([]),
  heroImage: z.string().optional(),
  updatedAt: isoDate,
});

export type Recipe = z.infer<typeof recipe>;
export type RecipeIngredient = z.infer<typeof recipeIngredient>;
export type RecipeCategory = z.infer<typeof recipeCategory>;
export type RecipeDifficulty = z.infer<typeof recipeDifficulty>;
export type SafetyLevel = z.infer<typeof safetyLevel>;
