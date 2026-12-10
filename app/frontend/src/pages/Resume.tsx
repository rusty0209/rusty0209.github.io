import { Printer, ArrowUpRight } from 'lucide-react';
import {
  awards,
  competencies,
  education,
  experience,
  profile,
} from '@/data/profile';
import { Tag } from '@/components/site/Primitives';

export default function Resume() {
  return (
    <>
      <div className="no-print border-b border-rule bg-paper-raised">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-4">
          <p className="font-mono-label text-ink-soft">Resume / updated November 2026</p>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[38px] items-center gap-2 border border-ink px-4 font-mono-label text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print / save PDF
          </button>
        </div>
      </div>

      <article className="shell py-12 md:py-16">
        <header className="border-b border-rule pb-8">
          <h1 className="font-display text-[clamp(2.75rem,7vw,5rem)] leading-[0.95] text-ink">{profile.name}</h1>
          <p className="mt-3 font-mono-label text-signal">
            {profile.role} · {profile.focus}
          </p>
          <p className="mt-4 font-mono-data text-[12px] text-ink-soft">
            {profile.location} · {profile.phone} ·{' '}
            <a href={`mailto:${profile.email}`} className="link-underline">
              {profile.email}
            </a>
          </p>
        </header>

        <section className="grid gap-8 border-b border-rule py-8 md:grid-cols-[160px_1fr]">
          <h2 className="font-mono-label text-ink-faint">Summary</h2>
          <p className="max-w-[76ch] text-[15px] leading-[1.75] text-ink">{profile.summary}</p>
        </section>

        <section className="grid gap-8 border-b border-rule py-8 md:grid-cols-[160px_1fr]">
          <h2 className="font-mono-label text-ink-faint">Experience</h2>
          <div className="space-y-9">
            {experience.map((role) => (
              <div key={`${role.title}-${role.period}`} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl leading-tight text-ink">
                    {role.organization}
                    <span className="text-ink-faint"> — {role.location}</span>
                  </h3>
                  <p className="font-mono-data text-[11px] text-ink-faint">{role.period}</p>
                </div>
                <p className="mt-1 text-[13px] font-medium text-signal">{role.title}</p>
                <ul className="mt-3 space-y-2.5">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-[14px] leading-relaxed text-ink-soft">
                      <span className="mt-[9px] h-1 w-1 shrink-0 bg-signal" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-b border-rule py-8 md:grid-cols-[160px_1fr]">
          <h2 className="font-mono-label text-ink-faint">Education</h2>
          <div className="space-y-5">
            {education.map((entry) => (
              <div key={entry.school} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl leading-tight text-ink">{entry.school}</h3>
                  <p className="mt-1 text-[13px] text-ink-soft">
                    {entry.program}
                    {entry.location ? ` · ${entry.location}` : ''}
                  </p>
                  {entry.note && <p className="mt-0.5 font-mono-data text-[11px] text-ink-faint">{entry.note}</p>}
                </div>
                <p className="font-mono-data text-[11px] text-ink-faint">{entry.period}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-b border-rule py-8 md:grid-cols-[160px_1fr]">
          <h2 className="font-mono-label text-ink-faint">Core competencies</h2>
          <div className="grid gap-px bg-rule sm:grid-cols-2">
            {competencies.map((group) => (
              <div key={group.title} className="bg-paper p-5">
                <h3 className="font-mono-label text-ink-soft">{group.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 border-b border-rule py-8 md:grid-cols-[160px_1fr]">
          <h2 className="font-mono-label text-ink-faint">Projects & awards</h2>
          <ul className="space-y-4">
            {awards.map((award) => (
              <li key={award.title} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule/60 pb-3 last:border-b-0 last:pb-0">
                <div>
                  <p className="text-[14px] font-medium text-ink">{award.title}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-ink-soft">{award.detail}</p>
                </div>
                <p className="font-mono-data text-[11px] text-ink-faint">{award.year}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="no-print flex flex-wrap items-center justify-between gap-4 pt-8">
          <p className="font-mono-data text-[11px] text-ink-faint">
            Prefer the long version? Every project has a work log.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-[42px] items-center gap-2 bg-ink px-5 font-mono-label text-paper transition-colors hover:bg-signal"
          >
            Email Rusty
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </article>
    </>
  );
}