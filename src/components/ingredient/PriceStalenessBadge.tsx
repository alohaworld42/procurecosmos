import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/Badge';

function daysBetween(iso: string): number {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return Infinity;
  return Math.floor((Date.now() - then) / (1000 * 60 * 60 * 24));
}

export function PriceStalenessBadge({ lastChecked }: { lastChecked: string }) {
  const t = useTranslations('Staleness');
  const days = daysBetween(lastChecked);
  if (days < 30) return <Badge tone="green">{t('fresh')}</Badge>;
  if (days < 90)
    return <Badge tone="amber">{t('ageing', { days })}</Badge>;
  return <Badge tone="red">{t('stale', { days })}</Badge>;
}
