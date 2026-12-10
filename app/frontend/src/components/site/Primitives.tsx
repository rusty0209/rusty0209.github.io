import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function SectionLabel({
  index,
  children,
  className,
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {index && <span className="font-mono-data text-[11px] text-signal">{index}</span>}
      <span className="font-mono-label text-ink-soft">{children}</span>
      <span className="h-px flex-1 bg-rule" aria-hidden="true" />
    </div>
  );
}

export function PageHeader({
  kicker,
  title,
  lede,
  aside,
}: {
  kicker: string;
  title: string;
  lede?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="border-b border-rule">
      <div className="shell grid gap-8 py-14 md:grid-cols-[1.5fr_1fr] md:items-end md:py-20">
        <div>
          <p className="font-mono-label text-signal">{kicker}</p>
          <h1 className="mt-4 max-w-[18ch] font-display text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.98] text-ink">
            {title}
          </h1>
          {lede && <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-ink-soft">{lede}</p>}
        </div>
        {aside && <div className="md:justify-self-end">{aside}</div>}
      </div>
    </header>
  );
}

export function Stars({ priority, label = true }: { priority: 3 | 4 | 5; label?: boolean }) {
  const filled = priority === 5 ? 5 : priority === 4 ? 4 : 3;
  return (
    <span className="inline-flex items-center gap-2" title={`Resume priority ${filled} of 5`}>
      {label && <span className="sr-only">Resume priority {filled} of 5.</span>}
      <span aria-hidden="true" className="tracking-[0.18em] text-[11px] text-signal">
        {'★'.repeat(filled)}
        <span className="text-rule-strong">{'★'.repeat(5 - filled)}</span>
      </span>
    </span>
  );
}

export function ScoreBar({ value, delay = 0 }: { value: number; delay?: number }) {
  return (
    <span className="block h-[3px] w-full bg-rule" aria-hidden="true">
      <span
        className="reveal-bar block h-full bg-signal"
        style={{ width: `${Math.max(2, Math.min(100, value * 100))}%`, animationDelay: `${delay}ms` }}
      />
    </span>
  );
}

export function MetaRow({ items }: { items: { term: string; value: ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.term} className="border-t border-rule pt-3">
          <dt className="font-mono-label text-ink-faint">{item.term}</dt>
          <dd className="mt-2 font-mono-data text-[13px] text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="border border-rule px-2 py-[3px] font-mono-label text-[10px] text-ink-soft">{children}</span>
  );
}