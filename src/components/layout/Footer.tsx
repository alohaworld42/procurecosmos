import { getTranslations } from 'next-intl/server';

export async function Footer() {
  const t = await getTranslations('Footer');
  const meta = await getTranslations('Meta');
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="container-wide flex flex-col gap-2 py-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {meta('siteName')} — {t('disclaimer')}
        </p>
        <p>{t('dataSource')}</p>
      </div>
    </footer>
  );
}
