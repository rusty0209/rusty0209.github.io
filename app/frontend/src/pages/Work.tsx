import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { areaOrder, eras, projects, type Area, type Era } from '@/data/projects';
import { PageHeader, Stars, Tag } from '@/components/site/Primitives';
import { cn } from '@/lib/utils';

type SortKey = 'timeline' | 'priority';

const eraCounts = new Map<Era, number>(eras.map((era) => [era.year, projects.filter((p) => p.era === era.year).length]));
const areaCounts = new Map<Area, number>(areaOrder.map((area) => [area, projects.filter((p) => p.area === area).length]));

export default function Work() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('timeline');

  const era = params.get('era') as Era | null;
  const area = params.get('area') as Area | null;

  const setFilter = (key: 'era' | 'area', value: string | null) => {
    const next = new URLSearchParams(params);
    if (value === null) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = projects.filter((project) => {
      if (era && project.era !== era) return false;
      if (area && project.area !== area) return false;
      if (!needle) return true;
      const haystack = [project.title, project.period, project.area, ...project.tech, ...project.bullets]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });

    return [...filtered].sort((a, b) =>
      sort === 'priority' ? b.priority - a.priority || a.num - b.num : a.num - b.num,
    );
  }, [era, area, query, sort]);

  const filtered = Boolean(era || area || query.trim());
  const reset = () => {
    setParams(new URLSearchParams(), { replace: true });
    setQuery('');
  };

  return (
    <>
      <PageHeader
        kicker="Work / 2023 – 2026"
        title="Thirty projects, one continuous question."
        lede="How do you make a search product return the right answer more often? Each entry below is a working log from that question — date, area, what was built, and what it was measured against."
        aside={
          <dl className="grid grid-cols-3 gap-6 border-t border-rule pt-4 font-mono-data md:border-t-0 md:border-l md:border-rule md:pl-8 md:pt-0">
            <div>
              <dt className="font-mono-label text-ink-faint">Projects</dt>
              <dd className="mt-2 text-[20px] text-ink">{projects.length}</dd>
            </div>
            <div>
              <dt className="font-mono-label text-ink-faint">Top priority</dt>
              <dd className="mt-2 text-[20px] text-signal">
                {projects.filter((p) => p.priority === 5).length}
              </dd>
            </div>
            <div>
              <dt className="font-mono-label text-ink-faint">Years</dt>
              <dd className="mt-2 text-[20px] text-ink">4</dd>
            </div>
          </dl>
        }
      />

      <div className="border-b border-rule bg-paper-raised">
        <div className="shell grid gap-6 py-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono-label text-ink-faint">Era</span>
            {eras.map((eraItem) => (
              <button
                key={eraItem.year}
                type="button"
                onClick={() => setFilter('era', era === eraItem.year ? null : eraItem.year)}
                aria-pressed={era === eraItem.year}
                className={cn(
                  'min-h-[32px] border px-2.5 font-mono-data text-[11px] transition-colors duration-150',
                  era === eraItem.year
                    ? 'border-ink bg-ink text-paper'
                    : 'border-rule text-ink-soft hover:border-signal hover:text-signal',
                )}
              >
                {eraItem.year} <span className="opacity-60">{eraCounts.get(eraItem.year)}</span>
              </button>
            ))}

            <span className="ml-2 mr-1 font-mono-label text-ink-faint">Area</span>
            {areaOrder.map((areaItem) => (
              <button
                key={areaItem}
                type="button"
                onClick={() => setFilter('area', area === areaItem ? null : areaItem)}
                aria-pressed={area === areaItem}
                className={cn(
                  'min-h-[32px] border px-2.5 font-mono-data text-[11px] transition-colors duration-150',
                  area === areaItem
                    ? 'border-ink bg-ink text-paper'
                    : 'border-rule text-ink-soft hover:border-signal hover:text-signal',
                )}
              >
                {areaItem}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="work-search" className="sr-only">
              Search projects
            </label>
            <div className="relative flex-1 lg:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint"
                aria-hidden="true"
              />
              <input
                id="work-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="title, metric, tool…"
                className="h-10 w-full border border-rule bg-paper pl-9 pr-3 font-mono-data text-[12px] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none focus:ring-1 focus:ring-signal"
              />
            </div>
            <div className="flex border border-rule" role="group" aria-label="Sort projects">
              {(
                [
                  { key: 'timeline', label: 'Order' },
                  { key: 'priority', label: 'Priority' },
                ] as { key: SortKey; label: string }[]
              ).map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setSort(option.key)}
                  aria-pressed={sort === option.key}
                  className={cn(
                    'min-h-[40px] px-3 font-mono-label transition-colors',
                    sort === option.key ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="shell py-8 md:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3">
          <p className="font-mono-data text-[11px] text-ink-faint">
            {visible.length} {visible.length === 1 ? 'project' : 'projects'}
            {era ? ` · ${era}` : ''}
            {area ? ` · ${area}` : ''}
          </p>
          {filtered && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 font-mono-label text-signal hover:underline"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>

        {visible.length === 0 ? (
          <div className="mt-10 border border-dashed border-rule-strong px-6 py-16 text-center">
            <p className="font-display text-2xl text-ink">No project matches that combination.</p>
            <p className="mx-auto mt-2 max-w-md text-[13px] text-ink-soft">
              Try clearing the search text, or check a different era — the archive runs from platform engineering in
              2023 to behavior mining in 2026.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex min-h-[42px] items-center gap-2 border border-ink px-4 font-mono-label text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Reset everything
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-rule">
            {visible.map((project) => (
              <li key={project.id}>
                <Link
                  to={`/work/${project.id}`}
                  className="group grid gap-3 px-1 py-6 transition-colors duration-200 hover:bg-paper-raised md:grid-cols-[76px_1fr_180px_120px] md:items-start md:gap-6 md:px-4"
                >
                  <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-1">
                    <span className="font-mono-data text-[12px] text-signal">
                      {String(project.num).padStart(2, '0')}
                    </span>
                    <span className="font-mono-data text-[10px] text-ink-faint">{project.era}</span>
                  </div>

                  <div className="min-w-0">
                    <h2 className="font-display text-[clamp(1.35rem,2.2vw,1.7rem)] leading-tight text-ink group-hover:text-signal">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 max-w-[62ch] text-[13px] leading-relaxed text-ink-soft">
                      {project.goal ?? project.bullets[0]}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <Tag>{project.area}</Tag>
                      {project.tech.slice(0, 3).map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </div>
                  </div>

                  <div className="font-mono-data text-[11px] text-ink-faint md:text-right">
                    <p>{project.period}</p>
                    <p className="mt-1 text-ink-soft">{project.bullets.length} work items</p>
                  </div>

                  <div className="flex items-center justify-between md:justify-end md:gap-4">
                    <Stars priority={project.priority} label={false} />
                    <ArrowRight
                      className="h-4 w-4 text-ink-faint transition-transform duration-200 group-hover:translate-x-1 group-hover:text-signal"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}