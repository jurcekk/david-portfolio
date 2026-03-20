import { useState, useEffect, useCallback } from 'react';
import { navItems } from '../../data/content';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MenuIcon, CloseIcon } from '../Icons';

const sectionIds = navItems.map((item) => item.href.replace('#', ''));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => document.body.classList.remove('no-scroll');
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-100 h-nav-height transition-all duration-300 ${
        scrolled
          ? 'bg-bg-primary/92 backdrop-blur-lg border-b border-border'
          : ''
      }`}
    >
      <div className="mx-auto max-w-[1100px] px-6 h-full flex items-center justify-between">
        <a href="#hero" className="text-2xl font-bold font-mono text-text-primary tracking-tight">
          DJ<span className="text-accent">.</span>
        </a>

        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`group relative text-sm font-medium py-1 transition-colors duration-150 ${
                    isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-[-2px] left-0 h-0.5 w-full bg-accent transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <button
          className="flex items-center justify-center bg-transparent border-none text-text-primary cursor-pointer p-1 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 top-nav-height bg-bg-primary/98 backdrop-blur-lg flex items-center justify-center animate-fade-in">
          <ul className="flex flex-col items-center gap-12">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-2xl font-semibold text-text-secondary hover:text-accent transition-colors duration-150"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
