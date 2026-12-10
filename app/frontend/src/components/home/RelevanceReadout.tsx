import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { evaluate, QUERY } from '@/lib/ranking';
import { ScoreBar, Stars } from '@/components/site/Primitives';

const evaluation = evaluate({
  k: 60,
  lexicalWeight: 1,
  denseWeight: 1,
  popularityWeight: 0.55,
  maxBoost: 0.7,
  freshnessWeight: 0.18,
  halfLifeDays: 120,
});

const top = evaluation.results.slice(0, 3);

export function RelevanceReadout() {
  return (
    <section aria-labelledby="readout-title" className="border border-rule bg-paper-raised">
      <div className="flex items-center justify-between border-b border-rule px-5 py-3">
        <p id="readout-title" className="font-mono-label text-ink-faint">
          Rank Lab / live sample
        </p>
        <span className="flex items-center gap-2 font-mono-label text-ink-faint">
          <span className="h-[5px] w-[5px] rounded-full bg-signal" aria-hidden="true" />
          deterministic
        </span>
      </div>

      <div className="border-b border-rule px-5 py-4">
        <p className="font-mono-label text-ink-faint">q</p>
        <p className="mt-1 font-mono-data text-[15px] text-ink">
          {QUERY}
          <span className="ml-2 inline-block h-[15px] w-px translate-y-[3px] bg-signal motion-safe:animate-pulse" aria-hidden="true" />
        </p>
      </div>

      <ol className="divide-y divide-rule">
        {top.map((item, index) => (
          <li key={item.doc.id} className="px-5 py-4">
            <div className="flex items-start gap-4">
              <span className="font-mono-data text-[13px] text-signal">{String(index + 1).padStart(2, '0')}</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium leading-snug text-ink">{item.doc.title}</p>
                <div className="mt-2 flex items-center gap-3">
                  <span className="flex-1">
                    <ScoreBar value={item.score / 0.024} delay={120 + index * 90} />
                  </span>
                  <span className="font-mono-data text-[12px] text-ink-soft">{item.score.toFixed(4)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-mono-label text-[10px] text-ink-faint">
                    {item.doc.source} · {item.doc.views.toLocaleString()} views
                  </span>
                  <Stars priority={item.doc.grade >= 3 ? 5 : item.doc.grade === 2 ? 4 : 3} label={false} />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex items-center justify-between gap-4 border-t border-rule px-5 py-3">
        <p className="font-mono-data text-[11px] text-ink-faint">
          NDCG@5 {evaluation.tuned.ndcg5.toFixed(3)} · Recall@5 {evaluation.tuned.recall5.toFixed(3)}
        </p>
        <Link
          to="/rank-lab"
          className="group inline-flex items-center gap-2 font-mono-label text-ink transition-colors hover:text-signal"
        >
          Tune it
          <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}