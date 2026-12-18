import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo, PillButton } from './UI';

const NAV_LINKS = [
  { label: 'Fonctionnalités', to: '/services' },
  { label: 'Événements', to: '/events' },
  { label: 'Réseau', to: '/community' },
  { label: 'Équipe', to: '/coach' },
  { label: 'Tarifs', to: '/join' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#111111]/95 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3.5 md:px-8">
        <Logo />

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to + '/'));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-medium transition-colors ${
                  active ? 'text-[#ff5c1a]' : 'text-white/85 hover:text-[#ff5c1a]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <PillButton to="/court" label="Demander une démo" tag="IA" variant="primary" />
        </div>

        <button
          type="button"
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-[#050505] border-t border-white/10"
          >
            <div className="flex flex-col gap-2 px-5 py-5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    pathname === item.to
                      ? 'bg-white/10 text-[#ff5c1a]'
                      : 'text-white/90 hover:bg-white/5 hover:text-[#ff5c1a]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-white/10">
                <PillButton
                  to="/court"
                  label="Demander une démo"
                  tag="IA"
                  variant="primary"
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
