import { getTranslations, setRequestLocale } from 'next-intl/server';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { getAllRecipes } from '@/lib/content/recipes';

export default async function RecipesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('RecipeList');
  const recipes = getAllRecipes();

  return (
    <div className="container-wide space-y-6 py-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        <p className="text-stone-600">{t('subtitle')}</p>
      </header>
      {recipes.length === 0 ? (
        <p className="text-stone-500">{t('empty')}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((r) => (
            <RecipeCard key={r.slug} recipe={r} />
          ))}
        </div>
      )}
    </div>
  );
}
