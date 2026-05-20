import { setRequestLocale } from 'next-intl/server';

export default async function OfflinePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = {
    de: {
      title: 'Du bist offline',
      body: 'Diese Seite ist nicht im Cache verfügbar. Bereits geöffnete Rezepte funktionieren weiterhin offline.',
    },
    en: {
      title: 'You are offline',
      body: 'This page is not in the cache. Previously opened recipes still work offline.',
    },
  };
  const m = messages[(locale as 'de' | 'en') in messages ? (locale as 'de' | 'en') : 'de'];

  return (
    <div className="container-prose space-y-3 py-16 text-center">
      <h1 className="text-3xl font-bold">{m.title}</h1>
      <p className="text-stone-600">{m.body}</p>
    </div>
  );
}
