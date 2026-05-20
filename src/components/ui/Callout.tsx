import type { ReactNode } from 'react';

type Variant = 'info' | 'caution' | 'critical';

const styles: Record<Variant, string> = {
  info: 'border-cosmos-500/40 bg-cosmos-50 text-cosmos-900',
  caution: 'border-amber-400/60 bg-amber-50 text-amber-900',
  critical: 'border-red-500/60 bg-red-50 text-red-900',
};

export function Callout({
  variant = 'info',
  title,
  children,
}: {
  variant?: Variant;
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <aside
      role="note"
      className={`rounded-md border-l-4 p-4 text-sm ${styles[variant]}`}
    >
      {title ? <p className="mb-1 font-semibold">{title}</p> : null}
      <div className="space-y-1">{children}</div>
    </aside>
  );
}
