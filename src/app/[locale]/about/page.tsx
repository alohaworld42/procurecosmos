import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('About');

  return (
    <div className="container-prose space-y-6 py-8">
      <h1 className="text-3xl font-bold">{t('title')}</h1>
      <p className="text-stone-700">{t('intro')}</p>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">{t('dataTitle')}</h2>
        <p className="text-stone-700">{t('dataBody')}</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">{t('contributingTitle')}</h2>
        <p className="text-stone-700">{t('contributingBody')}</p>
      </section>
    </div>
  );
}
