import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS } from '../data/content';

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const solid = scrolled || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const desktopLinkClass = ({ isActive }: { isActive: boolean }): string =>
    [
      'font-condensed relative py-2 text-[17px] font-normal uppercase tracking-[0.02em] transition-colors duration-200',
      isActive ? 'text-royal' : 'text-ink/80 hover:text-royal',
      isActive ? "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-ocean after:content-['']" : '',
    ].join(' ');

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        solid
          ? 'border-b border-white/70 bg-white/95 md:bg-white/75 shadow-[0_10px_30px_-14px_rgba(12,45,94,0.25)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Dispenso Digital home" className="shrink-0">
          <BrandLogo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={desktopLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="font-condensed hidden items-center gap-1.5 rounded-full border border-royal/60 bg-white/40 px-5 py-2 text-[17px] text-royal shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_6px_rgba(12,45,94,0.12)] transition-colors hover:bg-royal hover:text-white lg:inline-flex"
          >
            <span>Start Your Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-royal/25 bg-white/80 text-royal shadow-sm lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden bg-white/95 backdrop-blur-xl transition-[grid-template-rows,opacity,visibility] duration-300 ease-out lg:hidden ${
          menuOpen ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav aria-label="Mobile" className="space-y-1 px-4 pb-6 pt-2 sm:px-6">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-condensed block rounded-xl px-4 py-3 text-lg uppercase transition-colors ${
                    isActive ? 'bg-royal/10 text-royal' : 'text-ink hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-outline mt-4 inline-flex w-full">
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
