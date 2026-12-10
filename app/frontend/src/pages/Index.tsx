import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { careerArc, competencies, profile, stats } from '@/data/profile';
import { initiatives, projects } from '@/data/projects';
import { RelevanceReadout } from '@/components/home/RelevanceReadout';
import { SectionLabel, Stars, Tag } from '@/components/site/Primitives';

const featured = initiatives.filter((initiative) => initiative.priority === 5).slice(0, 4);

const method = [
  {
    index: '01',
    title: 'Label the truth',
    body: 'LLM judges and curated datasets replace slow manual labeling — then get audited against human labels before anyone trusts them.',
  },
  {
    index: '02',
    title: 'Rank against metrics',
    body: 'LambdaMART, pairwise RankNet, and RRF fusion trained directly on recall, MRR, and NDCG instead of proxy accuracy.',
  },
  {
    index: '03',
    title: 'Guard the cold start',
    body: 'Popularity and freshness boosts that lift proven content without burying the document published five minutes ago.',
  },
  {
    index: '04',
    title: 'Mine real behavior',
    body: 'Search telemetry shows how people actually reformulate queries and which documents they keep coming back to.',
  },
];

export default function Index() {
  return (
    <>
      <section className="border-b border-rule">
        <div className="shell grid gap-12 py-12 md:grid-cols-[1.38fr_1fr] md:gap-0 md:py-16 lg:py-20">
          <div className="md:pr-12 lg:pr-16">
            <p className="font-mono-label text-signal">
              {profile.role} / Search relevance / {profile.location}
            </p>

            <h1 className="mt-5 font-display text-[clamp(3.25rem,8.5vw,7rem)] leading-[0.92] tracking-[-0.02em] text-ink">
              Rusty
              <br />
              Parker
            </h1>

            <p className="mt-7 max-w-[34ch] text-[clamp(1.15rem,2.2vw,1.45rem)] leading-[1.4] text-ink">
              Builds and evaluates the ranking systems behind search — relevance labeling, neural reranking, and
              production evaluation.
            </p>

            <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
              Three years at ServiceNow across the full relevance stack: feature vectors, models trained on IR
              metrics, and LLM rerankers in automated pipelines.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/rank-lab"
                className="inline-flex min-h-[46px] items-center gap-3 bg-ink px-5 text-[13px] font-medium tracking-wide text-paper transition-colors duration-200 hover:bg-signal"
              >
                Open Rank Lab
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/work"
                className="inline-flex min-h-[46px] items-center gap-3 border border-ink px-5 text-[13px] font-medium tracking-wide text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
              >
                Selected work
              </Link>
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center gap-2 px-1 font-mono-label text-ink-soft transition-colors hover:text-ink"
              >
                Contact
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:border-l md:border-rule md:pl-10 lg:pl-12">
            <RelevanceReadout />
            <p className="mt-3 font-mono-data text-[11px] leading-relaxed text-ink-faint">
              RRF · popularity · freshness — computed in the browser, not a screenshot.
            </p>
          </div>
        </div>

        <div className="border-t border-rule">
          <dl className="shell grid grid-cols-2 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={[
                  'py-6 md:py-7',
                  index % 2 === 1 ? 'border-l border-rule pl-5 md:pl-8' : 'md:border-l md:border-rule md:pl-8',
                  index === 0 ? 'md:border-l-0 md:pl-0' : '',
                  index < 2 ? 'border-b border-rule md:border-b-0' : '',
                ].join(' ')}
              >
                <dd className="font-display text-[clamp(2rem,4vw,2.85rem)] leading-none text-signal">{stat.value}</dd>
                <dt className="mt-2 font-mono-label text-ink">{stat.label}</dt>
                <p className="mt-1 text-[12px] leading-snug text-ink-faint">{stat.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="about" className="border-b border-rule">
        <div className="shell py-16 md:py-24">
          <SectionLabel index="01">The arc</SectionLabel>
          <div className="mt-8 grid gap-10 md:grid-cols-[1.15fr_1fr] md:gap-16">
            <p className="font-display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.15] text-ink">
              “{profile.thesis}”
            </p>
            <div className="space-y-6">
              <p className="text-[15px] leading-[1.75] text-ink-soft">{profile.summary}</p>
              <div className="grid gap-px bg-rule sm:grid-cols-2">
                {careerArc.map((era) => (
                  <div key={era.year} className="bg-paper p-4">
                    <p className="font-mono-data text-[12px] text-signal">{era.year}</p>
                    <p className="mt-1 text-[14px] font-medium text-ink">{era.title}</p>
                    <p className="mt-1 text-[12px] leading-snug text-ink-faint">{era.from}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="shell py-16 md:py-24">
          <SectionLabel index="02">Selected initiatives</SectionLabel>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-[22ch] font-display text-[clamp(2rem,4.2vw,3rem)] leading-[1.05] text-ink">
              Seven years of work, consolidated into things that shipped.
            </h2>
            <Link to="/work" className="group inline-flex items-center gap-2 font-mono-label text-ink hover:text-signal">
              All 30 projects
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-px bg-rule md:grid-cols-2">
            {featured.map((initiative, index) => {
              const lead = projects.find((project) => initiative.projectIds.includes(project.id));
              return (
                <article key={initiative.title} className="bg-paper p-6 transition-colors duration-200 hover:bg-paper-raised lg:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono-data text-[11px] text-signal">
                      {String(index + 1).padStart(2, '0')} / {initiative.years}
                    </span>
                    <Stars priority={initiative.priority} />
                  </div>
                  <h3 className="mt-5 font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-tight text-ink">
                    {initiative.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{initiative.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {lead?.tech.slice(0, 4).map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                  <Link
                    to={`/work/${initiative.projectIds[0]}`}
                    className="mt-6 inline-flex items-center gap-2 font-mono-label text-ink-soft hover:text-signal"
                  >
                    Read the work log
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className="shell py-16 md:py-24">
          <SectionLabel index="03">Method</SectionLabel>
          <h2 className="mt-4 max-w-[26ch] font-display text-[clamp(2rem,4.2vw,3rem)] leading-[1.05] text-ink">
            Four moves that keep a ranker honest.
          </h2>

          <ol className="mt-10 grid gap-px bg-rule md:grid-cols-4">
            {method.map((step) => (
              <li key={step.index} className="bg-paper p-6">
                <span className="font-mono-data text-[11px] text-signal">{step.index}</span>
                <h3 className="mt-4 font-display text-2xl leading-tight text-ink">{step.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-px bg-rule md:grid-cols-2">
            {competencies.slice(0, 2).map((group) => (
              <div key={group.title} className="bg-paper-raised p-6 lg:p-8">
                <h3 className="font-mono-label text-ink-faint">{group.title}</h3>
                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[14px] leading-snug text-ink">
                      <span className="mt-[7px] h-1 w-1 shrink-0 bg-signal" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-b border-rule">
        <div className="shell py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
            <div>
              <SectionLabel index="04">Contact</SectionLabel>
              <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] text-ink">
                Open to search, ranking, and applied LLM roles.
              </h2>
              <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-ink-soft">
                Currently finishing graduate study in applied agentic AI and continuing work on relevance
                evaluation. Happiest when a metric moves for a reason I can explain.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[46px] items-center gap-3 bg-ink px-5 text-[13px] font-medium text-paper transition-colors hover:bg-signal"
                >
                  {profile.email}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/resume"
                  className="inline-flex min-h-[46px] items-center gap-3 border border-ink px-5 text-[13px] font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  View resume
                </Link>
              </div>
            </div>

            <dl className="grid grid-cols-1 gap-px self-start bg-rule sm:grid-cols-2">
              <div className="bg-paper-raised p-5">
                <dt className="font-mono-label text-ink-faint">Location</dt>
                <dd className="mt-2 text-[14px] text-ink">San Diego, California</dd>
              </div>
              <div className="bg-paper-raised p-5">
                <dt className="font-mono-label text-ink-faint">Phone</dt>
                <dd className="mt-2 font-mono-data text-[13px] text-ink">{profile.phone}</dd>
              </div>
              <div className="bg-paper-raised p-5">
                <dt className="font-mono-label text-ink-faint">Most recent</dt>
                <dd className="mt-2 text-[14px] text-ink">ML Engineer, ServiceNow</dd>
              </div>
              <div className="bg-paper-raised p-5">
                <dt className="font-mono-label text-ink-faint">Focus</dt>
                <dd className="mt-2 text-[14px] text-ink">Ranking · evaluation · LLM judges</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}