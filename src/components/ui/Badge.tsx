import type { ReactNode } from 'react';

type Tone = 'neutral' | 'cosmos' | 'amber' | 'red' | 'green';

const tones: Record<Tone, string> = {
  neutral: 'bg-stone-100 text-stone-700',
  cosmos: 'bg-cosmos-100 text-cosmos-900',
  amber: 'bg-amber-100 text-amber-900',
  red: 'bg-red-100 text-red-900',
  green: 'bg-emerald-100 text-emerald-900',
};

export function Badge({
  tone = 'neutral',
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return <span className={`badge ${tones[tone]}`}>{children}</span>;
}
