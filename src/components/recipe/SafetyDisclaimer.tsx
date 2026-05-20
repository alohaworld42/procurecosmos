import { useTranslations, useLocale } from 'next-intl';
import { Callout } from '@/components/ui/Callout';
import type { Recipe } from '@/lib/schemas/recipe';

export function SafetyDisclaimer({ safety }: { safety: Recipe['safety'] }) {
  const t = useTranslations('Safety');
  const locale = useLocale() as 'de' | 'en';
  const title = t(`level_${safety.level}` as 'level_info' | 'level_caution' | 'level_critical');

  return (
    <Callout variant={safety.level} title={title}>
      <p className="font-medium">{t('notMedicalAdvice')}</p>

      {safety.sterility?.required ? (
        <p>
          <strong>{t('sterility')}.</strong>{' '}
          {safety.sterility.note[locale]}
        </p>
      ) : null}

      {safety.pH ? (
        <p>
          <strong>{t('ph')}:</strong> {safety.pH.target} (±{safety.pH.tolerance})
        </p>
      ) : null}

      {safety.warnings.length > 0 && (
        <div>
          <p className="mt-1 font-semibold">{t('warnings')}:</p>
          <ul className="list-disc pl-5">
            {safety.warnings.map((w, i) => (
              <li key={i}>{w[locale]}</li>
            ))}
          </ul>
        </div>
      )}

      {safety.contraindications && safety.contraindications.length > 0 && (
        <div>
          <p className="mt-1 font-semibold">{t('contraindications')}:</p>
          <ul className="list-disc pl-5">
            {safety.contraindications.map((c, i) => (
              <li key={i}>{c[locale]}</li>
            ))}
          </ul>
        </div>
      )}

      {safety.allergens && safety.allergens.length > 0 && (
        <p>
          <strong>{t('allergens')}:</strong> {safety.allergens.join(', ')}
        </p>
      )}
    </Callout>
  );
}
