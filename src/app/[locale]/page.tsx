import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Callout } from '@/components/ui/Callout';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { getAllRecipes } from '@/lib/content/recipes';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const recipes = getAllRecipes().slice(0, 6);

  return (
    <div className="container-wide space-y-10 py-10">
      <section className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-wide text-cosmos-700">
            {t('Meta.tagline')}
          </p>
          <h1 className="text-4xl font-bold text-stone-900 sm:text-5xl">
            {t('Home.heroTitle')}
          </h1>
          <p className="max-w-prose text-lg text-stone-600">
            {t('Home.heroSubtitle')}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/recipes" className="btn-primary">
              {t('Home.ctaRecipes')}
            </Link>
            <Link href="/stores" className="btn-secondary">
              {t('Home.ctaStores')}
            </Link>
          </div>
        </div>
        <Callout variant="caution" title={t('Home.safetyTitle')}>
          <p>{t('Home.safetyBody')}</p>
          <p>
            <Link href="/safety" className="font-medium underline">
              {t('Nav.safety')} →
            </Link>
          </p>
        </Callout>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-stone-900">
          {t('Home.featuredTitle')}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((r) => (
            <RecipeCard key={r.slug} recipe={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
