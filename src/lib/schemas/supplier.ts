import { z } from 'zod';
import { bilingual } from './common';

export const supplierEntry = z.object({
  name: z.string().min(1),
  homepage: z.string().url(),
  country: z.enum(['DE', 'AT', 'CH', 'EU', 'INT']),
  notes: bilingual.optional(),
  affiliate: z.boolean().optional().default(false),
});

export const supplierRegistry = z.record(z.string(), supplierEntry);

export type SupplierEntry = z.infer<typeof supplierEntry>;
export type SupplierRegistry = z.infer<typeof supplierRegistry>;
