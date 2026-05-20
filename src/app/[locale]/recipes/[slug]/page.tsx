import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Badge } from '@/components/ui/Badge';
import { SafetyDisclaimer } from '@/components/recipe/SafetyDisclaimer';
import { IngredientLine } from '@/components/recipe/IngredientLine';
import { RecipeStepList } from '@/components/recipe/RecipeStepList';
import {
  getAllRecipes,
  getRecipeBySlug,
} from '@/lib/content/recipes';
import { getIngredientBySlug } from '@/lib/content/ingredients';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllRecipes().map((r) => ({ locale, slug: r.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) return {};
  const l = locale as 'de' | 'en';
  return {
    title: recipe.title[l],
    description: recipe.summary[l],
  };
}

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const recipe = getRecipeBySlug(slug);
  if (!recipe) notFound();
  const l = locale as 'de' | 'en';
  const t = await getTranslations();

  return (
    <article className="container-prose space-y-8 py-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="cosmos">{t(`Category.${recipe.category}`)}</Badge>
          <Badge tone="neutral">{t(`Difficulty.${recipe.difficulty}`)}</Badge>
          <Badge
            tone={
              recipe.safety.level === 'critical'
                ? 'red'
                : recipe.safety.level === 'caution'
                  ? 'amber'
                  : 'cosmos'
            }
          >
            {t(`Safety.level_${recipe.safety.level}`)}
          </Badge>
        </div>
        <h1 className="text-3xl font-bold text-stone-900">
          {recipe.title[l]}
        </h1>
        <p className="text-lg text-stone-600">{recipe.summary[l]}</p>
        <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-stone-500">{t('Recipe.prepTime')}</dt>
            <dd className="font-medium">
              {recipe.prepTimeMinutes} {t('Recipe.minutes')}
            </dd>
          </div>
          <div>
            <dt className="text-stone-500">{t('Recipe.yield')}</dt>
            <dd className="font-medium">
              {recipe.yield.amount} {recipe.yield.unit}
            </dd>
          </div>
          <div>
            <dt className="text-stone-500">{t('Recipe.shelfLife')}</dt>
            <dd className="font-medium">
              {recipe.shelfLifeDays} {t('Recipe.days')}
            </dd>
          </div>
          <div>
            <dt className="text-stone-500">{t('Recipe.storage')}</dt>
            <dd className="font-medium">{recipe.storage[l]}</dd>
          </div>
        </dl>
      </header>

      <SafetyDisclaimer safety={recipe.safety} />

      <section>
        <h2 className="mb-2 text-xl font-semibold">
          {t('Recipe.ingredients')}
        </h2>
        <ul className="divide-y divide-stone-100">
          {recipe.ingredients.map((line) => (
            <IngredientLine
              key={line.ingredientSlug}
              line={line}
              ingredient={getIngredientBySlug(line.ingredientSlug)}
            />
          ))}
        </ul>
      </section>

      {recipe.equipment.length > 0 && (
        <section>
          <h2 className="mb-2 text-xl font-semibold">
            {t('Recipe.equipment')}
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-stone-800">
            {recipe.equipment.map((e, i) => (
              <li key={i}>{e[l]}</li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-xl font-semibold">{t('Recipe.steps')}</h2>
        <RecipeStepList steps={recipe.steps} />
      </section>

      {recipe.sources.length > 0 && (
        <section>
          <h2 className="mb-2 text-xl font-semibold">
            {t('Recipe.sources')}
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-stone-700">
            {recipe.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cosmos-700 hover:underline"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
