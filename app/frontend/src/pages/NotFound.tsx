import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound({ inline = false }: { inline?: boolean }) {
  return (
    <section className={inline ? 'shell py-20' : 'shell py-28 md:py-36'}>
      <p className="font-mono-label text-signal">Error 404</p>
      <h1 className="mt-4 max-w-[20ch] font-display text-[clamp(2.5rem,6vw,4rem)] leading-[1] text-ink">
        That page did not rank.
      </h1>
      <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
        The URL you followed does not match a project in the archive. It may have been renamed, or the identifier was
        mistyped.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/work"
          className="inline-flex min-h-[44px] items-center gap-2 bg-ink px-5 text-[13px] font-medium text-paper transition-colors hover:bg-signal"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Browse all work
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 border border-ink px-5 text-[13px] font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}