import { useMemo, useState } from 'react';
import { RotateCcw, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import {
  QUERY,
  baselineConfig,
  defaultConfig,
  documents,
  evaluate,
  lexicalScore,
  relevantCount,
  zeroViewCount,
  type RankingConfig,
} from '@/lib/ranking';
import { PageHeader, ScoreBar, SectionLabel } from '@/components/site/Primitives';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

type Control = {
  key: keyof RankingConfig;
  label: string;
  detail: string;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
};

const controls: Control[] = [
  {
    key: 'popularityWeight',
    label: 'Popularity weight',
    detail: 'Log-scaled views, divided by the most-viewed document.',
    min: 0,
    max: 1.2,
    step: 0.05,
    format: (value) => value.toFixed(2),
  },
  {
    key: 'maxBoost',
    label: 'Maximum boost cap',
    detail: 'Hard ceiling so views can never outweigh relevance.',
    min: 0,
    max: 1.5,
    step: 0.05,
    format: (value) => `+${Math.round(value * 100)}%`,
  },
  {
    key: 'freshnessWeight',
    label: 'Freshness weight',
    detail: 'Decay applied to document age.',
    min: 0,
    max: 0.6,
    step: 0.01,
    format: (value) => value.toFixed(2),
  },
  {
    key: 'halfLifeDays',
    label: 'Freshness half-life',
    detail: 'Age at which the freshness signal halves.',
    min: 30,
    max: 365,
    step: 5,
    format: (value) => `${value} d`,
  },
  {
    key: 'k',
    label: 'RRF k',
    detail: 'Higher values flatten the influence of top retrieval ranks.',
    min: 10,
    max: 100,
    step: 5,
    format: (value) => String(value),
  },
  {
    key: 'denseWeight',
    label: 'Dense retrieval weight',
    detail: 'Semantic leg of the fusion, against lexical at 1.00.',
    min: 0,
    max: 2,
    step: 0.1,
    format: (value) => value.toFixed(1),
  },
];

const presets: { label: string; config: RankingConfig }[] = [
  { label: 'Tuned', config: defaultConfig },
  { label: 'RRF only', config: baselineConfig },
  {
    label: 'Popularity heavy',
    config: { ...defaultConfig, popularityWeight: 1.1, maxBoost: 1.2, freshnessWeight: 0.05 },
  },
  {
    label: 'Freshness heavy',
    config: { ...defaultConfig, popularityWeight: 0.15, maxBoost: 0.2, freshnessWeight: 0.5, halfLifeDays: 45 },
  },
];

const pct = (value: number) => `${(value * 100).toFixed(1)}%`;

function Delta({ value }: { value: number }) {
  const rounded = Number(value.toFixed(3));
  if (Math.abs(rounded) < 0.0005) {
    return (
      <span className="font-mono-data text-[11px] text-ink-faint">
        <Minus className="mr-1 inline h-3 w-3" aria-hidden="true" />
        0.000
      </span>
    );
  }
  const positive = rounded > 0;
  return (
    <span className={cn('font-mono-data text-[11px]', positive ? 'text-positive' : 'text-signal')}>
      {positive ? (
        <ArrowUp className="mr-1 inline h-3 w-3" aria-hidden="true" />
      ) : (
        <ArrowDown className="mr-1 inline h-3 w-3" aria-hidden="true" />
      )}
      {positive ? '+' : ''}
      {rounded.toFixed(3)}
    </span>
  );
}

export default function RankLab() {
  const [config, setConfig] = useState<RankingConfig>(defaultConfig);
  const evaluation = useMemo(() => evaluate(config), [config]);
  const relevantInTop5 = evaluation.results.slice(0, 5).filter((item) => item.doc.grade >= 2).length;
  const zeroViewRank = evaluation.results.findIndex((item) => item.doc.views === 0) + 1;
  const activePreset = presets.find(
    (preset) => JSON.stringify(preset.config) === JSON.stringify(config),
  )?.label;

  const update = (key: keyof RankingConfig, value: number) =>
    setConfig((current) => ({ ...current, [key]: value }));

  return (
    <>
      <PageHeader
        kicker="Rank Lab / 01"
        title="Popularity boosting, without burying the new document."
        lede="The product constraint from the production reranking epic: lift proven, useful content while leaving zero-view documents intact. Move the weights and watch NDCG@5, Recall@5, and every rank position respond."
        aside={
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 border border-rule bg-paper-raised p-5 font-mono-data">
            <div>
              <dt className="font-mono-label text-ink-faint">Query</dt>
              <dd className="mt-1 text-[13px] text-ink">vpn troubleshooting</dd>
            </div>
            <div>
              <dt className="font-mono-label text-ink-faint">Corpus</dt>
              <dd className="mt-1 text-[13px] text-ink">{documents.length} docs</dd>
            </div>
            <div>
              <dt className="font-mono-label text-ink-faint">Relevant</dt>
              <dd className="mt-1 text-[13px] text-ink">{relevantCount}</dd>
            </div>
            <div>
              <dt className="font-mono-label text-ink-faint">Zero-view</dt>
              <dd className="mt-1 text-[13px] text-ink">{zeroViewCount}</dd>
            </div>
          </dl>
        }
      />

      <section className="shell py-10 md:py-14">
        <div className="grid gap-px bg-rule lg:grid-cols-[340px_1fr]">
          <div className="bg-paper-raised">
            <div className="flex items-center justify-between border-b border-rule px-5 py-4">
              <p className="font-mono-label text-ink-soft">Config</p>
              <button
                type="button"
                onClick={() => setConfig(defaultConfig)}
                className="inline-flex items-center gap-2 font-mono-label text-ink-faint transition-colors hover:text-signal"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="divide-y divide-rule">
              {controls.map((control) => {
                const value = config[control.key];
                return (
                  <div key={control.key} className="px-5 py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <label htmlFor={`control-${control.key}`} className="font-mono-label text-ink">
                        {control.label}
                      </label>
                      <span className="font-mono-data text-[12px] text-signal">{control.format(value)}</span>
                    </div>
                    <Slider
                      id={`control-${control.key}`}
                      className="mt-3"
                      min={control.min}
                      max={control.max}
                      step={control.step}
                      value={[value]}
                      onValueChange={([next]) => update(control.key, next)}
                      aria-describedby={`hint-${control.key}`}
                    />
                    <p id={`hint-${control.key}`} className="mt-1 text-[11px] leading-snug text-ink-faint">
                      {control.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-rule px-5 py-4">
              <p className="font-mono-label text-ink-faint">Formula</p>
              <p className="mt-2 font-mono-data text-[11px] leading-relaxed text-ink-soft">
                score = rrf × (1 + min(cap, w<sub>pop</sub> · log(1+views)/log(1+max)))
                <br />
                <span className="pl-[4.6rem]">+ w<sub>fresh</sub> · 0.5^(age / half-life)</span>
              </p>
            </div>
          </div>

          <div className="bg-paper">
            <div className="grid gap-px bg-rule sm:grid-cols-2">
              {[
                { label: 'NDCG@5', tuned: evaluation.tuned.ndcg5, base: evaluation.base.ndcg5 },
                { label: 'Recall@5', tuned: evaluation.tuned.recall5, base: evaluation.base.recall5 },
              ].map((metric) => (
                <div key={metric.label} className="bg-paper-raised px-5 py-5">
                  <div className="flex items-baseline justify-between">
                    <p className="font-mono-label text-ink-faint">{metric.label}</p>
                    <Delta value={metric.tuned - metric.base} />
                  </div>
                  <p className="mt-2 font-display text-[clamp(2rem,3.4vw,2.6rem)] leading-none text-ink">
                    {metric.tuned.toFixed(3)}
                  </p>
                  <p className="mt-2 font-mono-data text-[11px] text-ink-faint">
                    baseline RRF-only {metric.base.toFixed(3)}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-y border-rule px-5 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-label text-ink-faint">Presets</span>
                {presets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setConfig(preset.config)}
                    aria-pressed={activePreset === preset.label}
                    className={cn(
                      'min-h-[32px] border px-2.5 font-mono-label transition-colors duration-150',
                      activePreset === preset.label
                        ? 'border-ink bg-ink text-paper'
                        : 'border-rule text-ink-soft hover:border-signal hover:text-signal',
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <p className="font-mono-data text-[11px] text-ink-faint">
                relevant in top 5: {relevantInTop5}/{relevantCount}
              </p>
            </div>

            <div className="border-b border-rule px-5 py-3">
              <div className="flex items-center justify-between gap-4 font-mono-label text-ink-faint">
                <span>Rank / document</span>
                <span className="hidden sm:inline">RRF · pop · fresh</span>
              </div>
            </div>

            <ol className="divide-y divide-rule">
              {evaluation.results.map((item, index) => {
                const zeroView = item.doc.views === 0;
                const topScore = evaluation.results[0].score;
                return (
                  <li
                    key={item.doc.id}
                    className={cn(
                      'px-5 py-4 transition-colors duration-200 hover:bg-paper-raised',
                      zeroView && 'border-l-2 border-l-signal',
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-8 shrink-0">
                        <span className="font-mono-data text-[13px] text-signal">
                          {String(item.rank).padStart(2, '0')}
                        </span>
                        <span className="mt-1 block font-mono-data text-[10px] text-ink-faint">
                          {item.moved === 0 ? '—' : item.moved > 0 ? `▲${item.moved}` : `▼${Math.abs(item.moved)}`}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-[14px] font-medium leading-snug text-ink">{item.doc.title}</p>
                          {zeroView && (
                            <span className="border border-signal px-1.5 py-[1px] font-mono-label text-[9px] text-signal">
                              zero views
                            </span>
                          )}
                          {item.doc.grade === 3 && (
                            <span className="font-mono-label text-[9px] text-ink-faint">grade 3</span>
                          )}
                        </div>
                        <p className="mt-1 line-clamp-1 text-[12px] leading-snug text-ink-faint">{item.doc.snippet}</p>
                        <div className="mt-2.5 flex items-center gap-3">
                          <span className="flex-1">
                            <ScoreBar value={item.score / topScore} delay={index * 40} />
                          </span>
                          <span className="font-mono-data text-[11px] text-ink-soft">{item.score.toFixed(4)}</span>
                        </div>
                      </div>

                      <div className="hidden w-[132px] shrink-0 text-right font-mono-data text-[10px] leading-relaxed text-ink-faint sm:block">
                        <p>rrf {item.rrf.toFixed(4)}</p>
                        <p>pop +{item.popularity.toFixed(2)}</p>
                        <p>fresh +{item.freshness.toFixed(3)}</p>
                        <p className="mt-1 text-ink-soft">
                          lex {lexicalScore(item.doc, QUERY).toFixed(2)} · dense {item.doc.dense.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="space-y-2 border-t border-rule px-5 py-4">
              <p className="font-mono-data text-[11px] leading-relaxed text-ink-soft">
                The zero-view document ranks <span className="text-signal">#{zeroViewRank}</span> under the current
                weights. Baseline is fusion only, with every boost at zero.
              </p>
              {config.maxBoost === 0 && config.popularityWeight > 0 && (
                <p className="font-mono-data text-[11px] text-signal">
                  Cap is 0 — popularity is multiplied out entirely.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="shell py-14 md:py-20">
          <SectionLabel index="02">What this models</SectionLabel>
          <div className="mt-8 grid gap-px bg-rule md:grid-cols-3">
            {[
              {
                title: 'Signals were the easy part',
                body: 'View count, use count, helpful count, created-on and updated-on all exist in the record. Deciding how they combine without wrecking relevance was the work.',
              },
              {
                title: 'Zero-view documents are the test',
                body: 'Every synthetic distribution was evaluated on new and low-view documents separately, so a lift on popular content could not hide a regression on cold start.',
              },
              {
                title: 'Metrics decide, not intuition',
                body: 'Popularity formulas were compared on Recall@5, Recall@10, and NDCG against the fusion baseline — the same harness shown here, scaled to production runs.',
              },
            ].map((card) => (
              <div key={card.title} className="bg-paper p-6">
                <h3 className="font-display text-2xl leading-tight text-ink">{card.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">{card.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[70ch] font-mono-data text-[11px] leading-relaxed text-ink-faint">
            Graded labels: 3 = fully answers, 2 = helpful, 1 = tangentially related, 0 = irrelevant. Scores are
            computed locally on every change; no model calls, no network.
          </p>
        </div>
      </section>
    </>
  );
}