'use client';

import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();

  return (
    <div className="ml-2 flex items-center gap-1 rounded-md border border-stone-200 p-0.5">
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          aria-current={l === locale ? 'page' : undefined}
          className={`rounded px-2 py-0.5 text-xs font-medium uppercase ${
            l === locale
              ? 'bg-cosmos-700 text-white'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
          onClick={() => {
            startTransition(() => {
              router.replace(pathname, { locale: l });
            });
          }}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
