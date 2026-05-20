import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import type { Recipe, SafetyLevel } from '@/lib/schemas/recipe';

const safetyDot: Record<SafetyLevel, string> = {
  info: 'bg-cosmos-500',
  caution: 'bg-amber-500',
  critical: 'bg-red-500',
};

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const t = useTranslations();
  const locale = useLocale() as 'de' | 'en';
  return (
    <Link
      href={`/recipes/${recipe.slug}`}
      className="group flex h-full flex-col rounded-lg border border-stone-200 bg-white p-4 transition-shadow hover:shadow-md"
    >
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`inline-block h-2 w-2 rounded-full ${safetyDot[recipe.safety.level]}`}
          aria-hidden
        />
        <Badge tone="cosmos">{t(`Category.${recipe.category}`)}</Badge>
        <Badge tone="neutral">{t(`Difficulty.${recipe.difficulty}`)}</Badge>
      </div>
      <h3 className="text-lg font-semibold text-stone-900 group-hover:text-cosmos-700">
        {recipe.title[locale]}
      </h3>
      <p className="mt-1 line-clamp-3 text-sm text-stone-600">
        {recipe.summary[locale]}
      </p>
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-stone-500">
        <span>
          {t('Recipe.prepTime')}: {recipe.prepTimeMinutes} {t('Recipe.minutes')}
        </span>
        <span>
          {t('Recipe.yield')}: {recipe.yield.amount} {recipe.yield.unit}
        </span>
        <span>
          {t('Recipe.shelfLife')}: {recipe.shelfLifeDays} {t('Recipe.days')}
        </span>
      </div>
    </Link>
  );
}
