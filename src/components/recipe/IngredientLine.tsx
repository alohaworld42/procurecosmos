import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { RecipeIngredient } from '@/lib/schemas/recipe';
import type { Ingredient } from '@/lib/schemas/ingredient';

export function IngredientLine({
  line,
  ingredient,
}: {
  line: RecipeIngredient;
  ingredient: Ingredient | undefined;
}) {
  const locale = useLocale() as 'de' | 'en';
  const unitDisplay = line.unit === 'pct' ? '%' : line.unit;
  return (
    <li className="flex flex-col gap-0.5 py-2">
      <div className="flex items-baseline gap-2">
        <span className="w-24 shrink-0 tabular-nums text-stone-900">
          {line.amount} {unitDisplay}
        </span>
        {ingredient ? (
          <Link
            href={`/ingredients/${ingredient.slug}`}
            className="font-medium text-cosmos-700 hover:underline"
          >
            {ingredient.name[locale]}
          </Link>
        ) : (
          <span className="font-medium text-stone-900">
            {line.ingredientSlug}
          </span>
        )}
      </div>
      {line.note && (
        <p className="pl-24 text-sm text-stone-500">{line.note[locale]}</p>
      )}
    </li>
  );
}
