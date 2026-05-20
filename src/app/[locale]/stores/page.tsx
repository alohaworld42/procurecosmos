import { getTranslations, setRequestLocale } from 'next-intl/server';
import { NearbyStoresMap } from '@/components/stores/NearbyStoresMap';

export default async function StoresPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Stores');

  return (
    <div className="container-wide space-y-6 py-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        <p className="text-stone-600">{t('subtitle')}</p>
      </header>
      <NearbyStoresMap />
    </div>
  );
}
