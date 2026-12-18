import React, { useEffect, useState } from 'react';
import { BatIcon, MenuIcon, CloseIcon, ArrowUpRight } from './Icons';
import ThemeToggle from './ThemeToggle';
import { navItems, socialLinks, sectionIds } from '../data';
import { useActiveSection, useBodyScrollLock, useScrollProgress } from '../hooks';

const Navbar = ({ theme, onToggleTheme }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const progress = useScrollProgress();

  useBodyScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress */}
      <div className="fixed inset-x-0 top-0 z-[130] h-[3px] bg-soft">
        <div
          className="h-full bg-gradient-to-r from-bat to-bat-soft shadow-[0_0_14px_var(--glow)] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <nav
        className={`fixed inset-x-0 top-0 z-[120] transition-all duration-500 ${
          scrolled
            ? 'border-b border-line bg-panel/90 py-3 backdrop-blur-xl'
            : 'border-b border-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3"
          >
            <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-bat/30 bg-bat/5 transition-colors group-hover:bg-bat/15">
              <BatIcon className="h-6 w-6 text-bat" />
              <span className="absolute -inset-1 rounded-xl border border-bat/10 transition-colors group-hover:border-bat/40" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg font-extrabold tracking-tight text-main transition-colors group-hover:text-bat">
                JEEWANTHA<span className="text-bat">.</span>
              </span>
              <span className="mt-1 block font-mono text-[9px] tracking-[0.3em] text-muted">
                GOTHAM // DEV
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`group relative flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active === item.id ? 'bg-bat/10 text-bat' : 'text-muted hover:bg-soft/60 hover:text-main'
                  }`}
                >
                  <span className="font-mono text-[9px] text-muted transition-colors group-hover:text-bat/60">
                    0{index + 1}
                  </span>
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-px origin-left bg-bat transition-transform duration-300 ${
                      active === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a
              href="#contact"
              className="clip-corner glow-btn hidden items-center gap-2 bg-bat px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-on-accent hover:bg-bat-soft sm:inline-flex"
            >
              Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-lg border border-line text-bat transition-colors hover:border-bat/50 lg:hidden"
            >
              {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[115] bg-panel/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <BatIcon className="absolute -bottom-[12%] -right-[10%] h-[75vw] w-[75vw] text-bat/5" />
        <div className="relative flex h-full flex-col justify-center px-8 pt-20">
          <p className="mb-8 font-mono text-[10px] tracking-[0.35em] text-bat">// NAVIGATION</p>
          <div className="flex flex-col gap-2">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`flex items-baseline gap-5 font-display text-4xl font-extrabold uppercase tracking-tight transition-all duration-500 sm:text-5xl ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                } ${active === item.id ? 'text-bat' : 'text-main hover:text-bat'}`}
                style={{ transitionDelay: open ? `${index * 70}ms` : '0ms' }}
              >
                <span className="font-mono text-xs text-bat/90">0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-muted transition-colors hover:border-bat/50 hover:text-bat"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
