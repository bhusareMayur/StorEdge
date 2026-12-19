import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, CONTACT } from '../data/siteData';

const navLinkCls = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-semibold transition-colors ${
    isActive ? 'text-brand-dark' : 'text-slate-600 hover:text-brand-dark'
  }`;

const mobileNavLinkCls = ({ isActive }: { isActive: boolean }) =>
  `block rounded-md px-3 py-2.5 text-base font-semibold transition-colors ${
    isActive
      ? 'bg-softgray text-brand-dark'
      : 'text-slate-700 hover:bg-softgray hover:text-navy'
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow ${
        scrolled ? 'shadow-md shadow-navy/5' : 'shadow-none'
      }`}
    >
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="StorEdge Solutions home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={navLinkCls}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={CONTACT.phoneLink}
            className="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-semibold text-navy transition-colors hover:border-navy"
          >
            <Phone size={15} className="text-brand" />
            <span className="hidden xl:inline">{CONTACT.phoneDisplay}</span>
          </a>
          <Link
            to="/contact"
            className="rounded-md bg-brand px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
          >
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-md border border-line p-2 text-navy lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 top-16 z-40 lg:hidden ${open ? '' : 'pointer-events-none'}`}
      >
        <div
          className={`absolute inset-0 bg-navy-dark/50 transition-opacity ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
        <nav
          className={`absolute right-0 top-0 h-full w-72 max-w-[85%] overflow-y-auto bg-white p-6 shadow-xl transition-transform duration-300 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
          aria-label="Mobile"
        >
          <ul className="space-y-1">
            <li>
              <NavLink
                to="/"
                end
                onClick={() => setOpen(false)}
                className={mobileNavLinkCls}
              >
                Home
              </NavLink>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={mobileNavLinkCls}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-6 block rounded-md bg-brand px-4 py-3 text-center text-base font-bold text-white transition-colors hover:bg-brand-dark"
          >
            Get a Quote
          </Link>
          <a
            href={CONTACT.phoneLink}
            className="mt-3 flex items-center justify-center gap-2 rounded-md border border-line px-4 py-3 text-sm font-semibold text-navy"
          >
            <Phone size={16} className="text-brand" />
            {CONTACT.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  );
}
