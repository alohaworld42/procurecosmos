import { useLocale } from 'next-intl';
import type { Bilingual } from '@/lib/schemas/common';

export function RecipeStepList({ steps }: { steps: Bilingual[] }) {
  const locale = useLocale() as 'de' | 'en';
  return (
    <ol className="space-y-3">
      {steps.map((step, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cosmos-700 text-sm font-semibold text-white">
            {i + 1}
          </span>
          <p className="pt-1 text-stone-800">{step[locale]}</p>
        </li>
      ))}
    </ol>
  );
}
