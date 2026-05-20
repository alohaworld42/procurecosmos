import fs from 'node:fs';
import path from 'node:path';
import {
  supplierRegistry,
  type SupplierEntry,
  type SupplierRegistry,
} from '@/lib/schemas/supplier';

const REGISTRY_PATH = path.join(
  process.cwd(),
  'content',
  'suppliers',
  'registry.json'
);

let cache: SupplierRegistry | null = null;

function load(): SupplierRegistry {
  if (cache) return cache;
  const raw = fs.readFileSync(REGISTRY_PATH, 'utf8');
  cache = supplierRegistry.parse(JSON.parse(raw));
  return cache;
}

export function getSupplierRegistry(): SupplierRegistry {
  return load();
}

export function resolveSupplier(key: string): SupplierEntry | undefined {
  return load()[key];
}
