import { Link } from 'react-router-dom';
import { profile } from '@/data/profile';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl leading-none text-ink">{profile.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
            Machine learning engineer. Search relevance, ranking, and evaluation.
          </p>
          <p className="mt-6 font-mono-label text-ink-faint">{profile.location}</p>
        </div>

        <div>
          <p className="font-mono-label text-ink-faint">Sections</p>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li>
              <Link to="/work" className="link-underline">
                All work
              </Link>
            </li>
            <li>
              <Link to="/rank-lab" className="link-underline">
                Rank Lab
              </Link>
            </li>
            <li>
              <Link to="/resume" className="link-underline">
                Resume
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono-label text-ink-faint">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li>
              <a href={`mailto:${profile.email}`} className="link-underline break-all">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`} className="link-underline">
                {profile.phone}
              </a>
            </li>
            <li className="font-mono-data text-xs text-ink-faint">arXiv:2304.09542 — sliding-window reranker</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="shell flex flex-col gap-2 py-5 text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-label">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono-label">Built as an evidence-first portfolio</p>
        </div>
      </div>
    </footer>
  );
}