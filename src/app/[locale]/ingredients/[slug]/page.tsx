import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/Badge';
import { Callout } from '@/components/ui/Callout';
import { SupplierTable } from '@/components/ingredient/SupplierTable';
import {
  getAllIngredients,
  getIngredientBySlug,
} from '@/lib/content/ingredients';
import { getRecipesUsingIngredient } from '@/lib/content/recipes';
import { routing } from '@/i18n/routing';
import type { Availability } from '@/lib/schemas/ingredient';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllIngredients().map((i) => ({ locale, slug: i.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const ing = getIngredientBySlug(slug);
  if (!ing) return {};
  const l = locale as 'de' | 'en';
  return {
    title: ing.name[l],
    description: ing.description[l].slice(0, 160),
  };
}

const availabilityTone: Record<Availability, 'green' | 'amber' | 'neutral'> = {
  likely: 'green',
  sometimes: 'amber',
  unlikely: 'neutral',
};

export default async function IngredientPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const ing = getIngredientBySlug(slug);
  if (!ing) notFound();
  const l = locale as 'de' | 'en';
  const t = await getTranslations();
  const usedIn = getRecipesUsingIngredient(slug);

  return (
    <article className="container-prose space-y-8 py-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{ing.name[l]}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-600">
          {ing.inci && (
            <span>
              <strong>{t('Ingredient.inci')}:</strong> {ing.inci}
            </span>
          )}
          {ing.casNumber && (
            <span>
              <strong>{t('Ingredient.cas')}:</strong> {ing.casNumber}
            </span>
          )}
          {ing.typicalUsePct && (
            <span>
              <strong>{t('Ingredient.typicalUse')}:</strong>{' '}
              {ing.typicalUsePct.min}–{ing.typicalUsePct.max}%
            </span>
          )}
        </div>
        <p className="text-stone-700">{ing.description[l]}</p>
      </header>

      {ing.hazards && ing.hazards.length > 0 && (
        <Callout variant="caution" title={t('Ingredient.hazards')}>
          <ul className="list-disc pl-5">
            {ing.hazards.map((h, i) => (
              <li key={i}>{h[l]}</li>
            ))}
          </ul>
        </Callout>
      )}

      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold">
            {t('Ingredient.localAvailability')}
          </h2>
          <Link href="/stores" className="text-sm text-cosmos-700 hover:underline">
            {t('Ingredient.findLocal')} →
          </Link>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {(['pharmacy', 'drugstore', 'healthFood'] as const).map((kind) => {
            const value = ing.localAvailability[kind];
            return (
              <div
                key={kind}
                className="flex items-center justify-between rounded-md border border-stone-200 bg-white px-3 py-2 text-sm"
              >
                <span className="font-medium">
                  {t(`Availability.${kind}`)}
                </span>
                <Badge tone={availabilityTone[value]}>
                  {t(`Availability.${value}`)}
                </Badge>
              </div>
            );
          })}
        </div>
        {ing.localAvailability.note && (
          <p className="text-sm text-stone-500">
            {ing.localAvailability.note[l]}
          </p>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t('Ingredient.suppliers')}</h2>
        <SupplierTable ingredient={ing} />
      </section>

      {usedIn.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">{t('Ingredient.usedIn')}</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {usedIn.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/recipes/${r.slug}`}
                  className="block rounded-md border border-stone-200 bg-white p-3 hover:border-cosmos-500"
                >
                  <p className="font-medium text-stone-900">{r.title[l]}</p>
                  <p className="line-clamp-2 text-sm text-stone-600">
                    {r.summary[l]}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
