import { z } from 'zod';
import { bilingual, isoDate, slugString } from './common';

export const availability = z.enum(['likely', 'sometimes', 'unlikely']);

export const ingredientSupplier = z.object({
  supplierKey: z.string().min(1),
  productName: z.string().min(1),
  url: z.string().url(),
  price: z.number().positive(),
  packageSize: z.object({
    amount: z.number().positive(),
    unit: z.enum(['g', 'mg', 'ml', 'kg', 'l', 'pcs']),
  }),
  unitPrice: z.object({
    value: z.number().positive(),
    unit: z.enum(['EUR/g', 'EUR/ml', 'EUR/kg', 'EUR/l', 'EUR/pcs']),
  }),
  lastChecked: isoDate,
  shipsTo: z.array(z.enum(['DE', 'AT', 'CH', 'EU', 'INT'])).min(1),
});

export const ingredient = z.object({
  slug: slugString,
  version: z.literal(1),
  name: bilingual,
  inci: z.string().optional(),
  casNumber: z.string().optional(),
  description: bilingual,
  typicalUsePct: z
    .object({ min: z.number().min(0), max: z.number().max(100) })
    .optional(),
  hazards: z.array(bilingual).optional(),
  localAvailability: z.object({
    pharmacy: availability,
    drugstore: availability,
    healthFood: availability,
    note: bilingual.optional(),
  }),
  suppliers: z.array(ingredientSupplier).default([]),
  updatedAt: isoDate,
});

export type IngredientSupplier = z.infer<typeof ingredientSupplier>;
export type Ingredient = z.infer<typeof ingredient>;
export type Availability = z.infer<typeof availability>;
