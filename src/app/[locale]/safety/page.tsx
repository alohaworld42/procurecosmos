import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Callout } from '@/components/ui/Callout';

const body = {
  de: {
    title: 'Sicherheit & Verantwortung',
    intro:
      'Selbst hergestellte Kosmetika sind kein Spielzeug. Vieles davon kommt in Kontakt mit empfindlicher Haut, Augen oder Schleimhäuten. Bitte beachte folgende Grundsätze:',
    points: [
      'Arbeite immer hygienisch — Hände waschen, Gerätschaften auskochen, Einweghandschuhe bei Schleimhaut-Produkten.',
      'Verwende für Schleimhaut-Anwendungen (Nase, Augen, Mund) ausschließlich pharmazeutische Rohstoffe und korrekte Konservierer.',
      'Notiere Datum und Verfallsdatum auf jeder Flasche. Bei wässrigen Zubereitungen ohne professionelle Konservierung max. 24–72 h verwendbar.',
      'Bei Rötung, Brennen, Atemproblemen oder allergischen Reaktionen sofort absetzen und einen Arzt aufsuchen.',
      'Nicht alle Rezepte sind für Schwangere, Stillende, Kinder oder Allergiker geeignet — lies die Gegenanzeigen.',
    ],
    medicalTitle: 'Keine medizinische Beratung',
    medicalBody:
      'Die Inhalte dieser App ersetzen keine ärztliche oder pharmazeutische Beratung. Bei Krankheit oder Unsicherheit konsultiere Arzt oder Apotheker.',
  },
  en: {
    title: 'Safety & responsibility',
    intro:
      'Homemade cosmetics are not toys. Many contact sensitive skin, eyes, or mucosa. Please follow these principles:',
    points: [
      'Always work hygienically — wash hands, boil equipment, wear disposable gloves for mucosal products.',
      'For mucosal use (nose, eyes, mouth) use only pharmaceutical-grade raw materials and proper preservatives.',
      'Label every bottle with preparation and expiry date. Aqueous mixtures without proper preservation last only 24–72 h.',
      'Stop immediately and consult a doctor at redness, burning, breathing problems or allergic reactions.',
      'Not every recipe is suitable for pregnant or nursing people, children, or allergy sufferers — read the contraindications.',
    ],
    medicalTitle: 'Not medical advice',
    medicalBody:
      'This app does not replace medical or pharmaceutical advice. When ill or in doubt, consult a doctor or pharmacist.',
  },
} as const;

export default async function SafetyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await getTranslations();
  const l = (locale as 'de' | 'en') in body ? (locale as 'de' | 'en') : 'de';
  const text = body[l];

  return (
    <div className="container-prose space-y-6 py-8">
      <h1 className="text-3xl font-bold">{text.title}</h1>
      <p className="text-stone-700">{text.intro}</p>
      <ul className="list-disc space-y-2 pl-5 text-stone-800">
        {text.points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
      <Callout variant="critical" title={text.medicalTitle}>
        <p>{text.medicalBody}</p>
      </Callout>
    </div>
  );
}
