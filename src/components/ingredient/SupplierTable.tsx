import { useTranslations } from 'next-intl';
import { PriceStalenessBadge } from './PriceStalenessBadge';
import { getSupplierRegistry } from '@/lib/content/suppliers';
import type { Ingredient } from '@/lib/schemas/ingredient';

function fmtPrice(value: number, currency = 'EUR') {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency,
  }).format(value);
}

function fmtUnitPrice(value: number, unit: string) {
  return `${new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  }).format(value)} / ${unit.split('/')[1]}`;
}

export function SupplierTable({ ingredient }: { ingredient: Ingredient }) {
  const t = useTranslations('Ingredient');
  const tStale = useTranslations('Staleness');
  const registry = getSupplierRegistry();
  const rows = [...ingredient.suppliers].sort(
    (a, b) => a.unitPrice.value - b.unitPrice.value
  );

  if (rows.length === 0) {
    return <p className="text-sm text-stone-500">{t('noSuppliers')}</p>;
  }

  const anyOld = rows.some((r) => {
    const days =
      (Date.now() - new Date(r.lastChecked).getTime()) / 86_400_000;
    return days > 90;
  });

  return (
    <div className="space-y-3">
      {anyOld && (
        <p className="rounded bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {tStale('warningOld')}
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
              <th className="border-b border-stone-200 py-2 pr-3">
                {t('supplier')}
              </th>
              <th className="border-b border-stone-200 py-2 pr-3">
                {t('package')}
              </th>
              <th className="border-b border-stone-200 py-2 pr-3 text-right">
                {t('unitPrice')}
              </th>
              <th className="border-b border-stone-200 py-2 pr-3">
                {t('lastChecked')}
              </th>
              <th className="border-b border-stone-200 py-2 pr-3">
                {t('shipsTo')}
              </th>
              <th className="border-b border-stone-200 py-2" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const supplier = registry[row.supplierKey];
              return (
                <tr key={row.url} className="align-top">
                  <td className="border-b border-stone-100 py-3 pr-3">
                    <div className="font-medium text-stone-900">
                      {supplier?.name ?? row.supplierKey}
                    </div>
                    <div className="text-xs text-stone-500">
                      {row.productName}
                    </div>
                  </td>
                  <td className="border-b border-stone-100 py-3 pr-3 tabular-nums">
                    {row.packageSize.amount} {row.packageSize.unit}
                    <div className="text-xs text-stone-500">
                      {fmtPrice(row.price)}
                    </div>
                  </td>
                  <td className="border-b border-stone-100 py-3 pr-3 text-right tabular-nums font-medium">
                    {fmtUnitPrice(row.unitPrice.value, row.unitPrice.unit)}
                  </td>
                  <td className="border-b border-stone-100 py-3 pr-3">
                    <PriceStalenessBadge lastChecked={row.lastChecked} />
                  </td>
                  <td className="border-b border-stone-100 py-3 pr-3 text-xs text-stone-600">
                    {row.shipsTo.join(' · ')}
                  </td>
                  <td className="border-b border-stone-100 py-3">
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className="btn-secondary !px-3 !py-1 text-xs"
                    >
                      {t('openShop')} ↗
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
