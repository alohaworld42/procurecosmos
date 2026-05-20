import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { LocaleSwitcher } from './LocaleSwitcher';

export async function Header() {
  const t = await getTranslations('Nav');
  const meta = await getTranslations('Meta');
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="container-wide flex items-center justify-between py-3">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-lg font-semibold text-cosmos-900">
            {meta('siteName')}
          </span>
          <span className="hidden text-xs text-stone-500 sm:inline">
            {meta('tagline')}
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/recipes"
            className="rounded px-3 py-1.5 text-stone-700 hover:bg-stone-100"
          >
            {t('recipes')}
          </Link>
          <Link
            href="/stores"
            className="rounded px-3 py-1.5 text-stone-700 hover:bg-stone-100"
          >
            {t('stores')}
          </Link>
          <Link
            href="/safety"
            className="rounded px-3 py-1.5 text-stone-700 hover:bg-stone-100"
          >
            {t('safety')}
          </Link>
          <Link
            href="/about"
            className="rounded px-3 py-1.5 text-stone-700 hover:bg-stone-100"
          >
            {t('about')}
          </Link>
          <LocaleSwitcher />
        </nav>
      </div>
    </header>
  );
}
