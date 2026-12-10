import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projects, getProject, initiatives } from '@/data/projects';
import { Stars, Tag } from '@/components/site/Primitives';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = id ? getProject(id) : undefined;

  if (!project) {
    return <NotFound inline />;
  }

  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const initiative = initiatives.find((item) => item.projectIds.includes(project.id));
  const related = projects
    .filter((item) => item.id !== project.id && (item.area === project.area || item.era === project.era))
    .slice(0, 3);

  return (
    <>
      <div className="border-b border-rule">
        <div className="shell flex items-center justify-between gap-4 py-4">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono-label text-ink-soft transition-colors hover:text-signal"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            All work
          </Link>
          <p className="font-mono-data text-[11px] text-ink-faint">
            {String(project.num).padStart(2, '0')} / {projects.length}
          </p>
        </div>
      </div>

      <header className="border-b border-rule">
        <div className="shell grid gap-10 py-12 md:grid-cols-[1.5fr_1fr] md:py-16">
          <div>
            <p className="font-mono-label text-signal">
              {project.era} · {project.area}
            </p>
            <h1 className="mt-4 max-w-[24ch] font-display text-[clamp(2.25rem,5.2vw,3.9rem)] leading-[1.02] text-ink">
              {project.title}
            </h1>
            {project.goal && (
              <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-ink-soft">{project.goal}</p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {project.tech.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-px self-start bg-rule">
            <div className="bg-paper-raised p-4">
              <dt className="font-mono-label text-ink-faint">Period</dt>
              <dd className="mt-2 font-mono-data text-[13px] text-ink">{project.period}</dd>
            </div>
            <div className="bg-paper-raised p-4">
              <dt className="font-mono-label text-ink-faint">Priority</dt>
              <dd className="mt-2 text-signal">
                <Stars priority={project.priority} />
              </dd>
            </div>
            <div className="bg-paper-raised p-4">
              <dt className="font-mono-label text-ink-faint">Area</dt>
              <dd className="mt-2 font-mono-data text-[13px] text-ink">{project.area}</dd>
            </div>
            <div className="bg-paper-raised p-4">
              <dt className="font-mono-label text-ink-faint">Era</dt>
              <dd className="mt-2 font-mono-data text-[13px] text-ink">{project.era}</dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="shell grid gap-12 py-12 md:grid-cols-[1fr_300px] md:py-16">
        <div>
          <h2 className="font-mono-label text-ink-faint">Work log</h2>
          <ol className="mt-6 divide-y divide-rule border-t border-rule">
            {project.bullets.map((bullet, i) => (
              <li key={bullet} className="flex gap-5 py-4">
                <span className="w-6 shrink-0 font-mono-data text-[11px] text-signal">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-[15px] leading-relaxed text-ink">{bullet}</p>
              </li>
            ))}
          </ol>

          {project.note && (
            <aside className="mt-8 border-l-2 border-l-signal bg-paper-raised px-5 py-4">
              <p className="font-mono-label text-ink-faint">Context</p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink">{project.note}</p>
            </aside>
          )}

          {initiative && (
            <div className="mt-10 border-t border-rule pt-6">
              <p className="font-mono-label text-ink-faint">Part of</p>
              <p className="mt-2 font-display text-2xl text-ink">{initiative.title}</p>
              <p className="mt-2 max-w-[62ch] text-[14px] leading-relaxed text-ink-soft">{initiative.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {initiative.projectIds
                  .filter((projectId) => projectId !== project.id)
                  .map((projectId) => {
                    const sibling = getProject(projectId);
                    return sibling ? (
                      <Link
                        key={projectId}
                        to={`/work/${projectId}`}
                        className="inline-flex items-center gap-2 border border-rule px-3 py-1.5 font-mono-data text-[11px] text-ink-soft transition-colors hover:border-signal hover:text-signal"
                      >
                        {sibling.title}
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ) : null;
                  })}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-8">
          <div>
            <p className="font-mono-label text-ink-faint">Related</p>
            <ul className="mt-4 divide-y divide-rule border-t border-rule">
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/work/${item.id}`}
                    className="group flex items-start justify-between gap-3 py-3 transition-colors hover:text-signal"
                  >
                    <span className="text-[13px] leading-snug text-ink group-hover:text-signal">{item.title}</span>
                    <span className="mt-0.5 shrink-0 font-mono-data text-[10px] text-ink-faint">{item.era}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-rule bg-paper-raised p-5">
            <p className="font-mono-label text-ink-faint">Try the model</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
              The popularity and freshness weights in Rank Lab exist because of this project. Move them yourself.
            </p>
            <Link
              to="/rank-lab"
              className="mt-4 inline-flex items-center gap-2 font-mono-label text-ink hover:text-signal"
            >
              Open Rank Lab
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </section>

      <nav aria-label="Project navigation" className="border-t border-rule">
        <div className="shell grid gap-px bg-rule sm:grid-cols-2">
          {previous ? (
            <Link to={`/work/${previous.id}`} className="group bg-paper px-5 py-6 transition-colors hover:bg-paper-raised">
              <p className="font-mono-label text-ink-faint">← Previous</p>
              <p className="mt-2 font-display text-xl text-ink group-hover:text-signal">{previous.title}</p>
            </Link>
          ) : (
            <div className="hidden bg-paper sm:block" />
          )}
          {next && (
            <Link
              to={`/work/${next.id}`}
              className="group bg-paper px-5 py-6 text-right transition-colors hover:bg-paper-raised"
            >
              <p className="font-mono-label text-ink-faint">Next →</p>
              <p className="mt-2 font-display text-xl text-ink group-hover:text-signal">{next.title}</p>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}