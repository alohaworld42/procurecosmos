import { z } from 'zod';

export const bilingual = z.object({
  de: z.string().min(1),
  en: z.string().min(1),
});

export type Bilingual = z.infer<typeof bilingual>;

export const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be ISO date YYYY-MM-DD');

export const slugString = z
  .string()
  .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/, 'Must be a lowercase kebab-case slug');
