import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks, profile } from '@/data/profile';
import { cn } from '@/lib/utils';

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-[2px]">
      <div className="shell flex h-[68px] items-center justify-between gap-6">
        <Link to="/" className="group flex items-baseline gap-3" aria-label={`${profile.name} — home`}>
          <span className="font-mono-label text-ink">Rusty Parker</span>
          <span className="hidden font-mono-label text-ink-faint sm:inline">ML / Search</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === '/'}
              className={({ isActive }) =>
                cn(
                  'relative py-1 font-mono-label text-ink-soft transition-colors duration-200 hover:text-ink',
                  isActive && 'text-ink after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-signal',
                  link.href === '/#about' && location.hash === '#about' &&
                    'text-ink after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-signal',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="flex h-9 w-9 items-center justify-center border border-ink text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
            aria-label="Email Rusty Parker"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center border border-rule text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-rule bg-paper-raised md:hidden">
          <nav aria-label="Mobile" className="shell flex flex-col py-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="flex min-h-[48px] items-center justify-between border-b border-rule/70 font-mono-label text-ink-soft last:border-b-0 hover:text-ink"
              >
                {link.label}
                <span className="font-mono-data text-[11px] text-ink-faint">→</span>
              </Link>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="flex min-h-[48px] items-center justify-between font-mono-label text-signal"
            >
              Email
              <span className="font-mono-data text-[11px]">{profile.email}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}