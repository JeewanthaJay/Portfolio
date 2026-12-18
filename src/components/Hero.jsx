import React from 'react';
import Reveal from './Reveal';
import { BatIcon, ArrowRight, Download, Sparkles } from './Icons';
import { useTypewriter } from '../hooks';
import { projects, roles } from '../data';

const PARTICLES = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 95}%`,
  top: `${(index * 53) % 82}%`,
  size: index % 3 === 0 ? 3 : 2,
  delay: `${index * 0.55}s`,
}));

const STATS = [
  { value: `${String(projects.length).padStart(2, '0')}+`, label: 'Projects shipped' },
  { value: '10', label: 'Core skills' },
  { value: '∞', label: 'Ideas in progress' },
];

const Hero = () => {
  const typed = useTypewriter(roles);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-80" />
      <div className="pointer-events-none absolute left-1/2 top-[42%] h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 bat-signal" />
      <BatIcon className="pointer-events-none absolute -right-[5%] top-[6%] h-auto w-[58vw] max-w-[720px] -rotate-12 text-bat/[0.06]" />
      <div className="pointer-events-none absolute -left-[12%] top-[18%] h-[520px] w-[520px] rounded-full bg-bat/[0.04] blur-[100px]" />

      {PARTICLES.map((particle) => (
        <span
          key={particle.id}
          className="particle pointer-events-none absolute rounded-full bg-bat/50"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        {/* Copy */}
        <div>
          <Reveal>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-bat/20 bg-bat/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-bat animate-pulse-dot" />
              <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-bat sm:text-[10px]">
                Available for opportunities
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.4em] text-muted">
              // Hello, I&apos;m
            </p>
            <h1 className="font-display text-[clamp(3rem,9.2vw,7rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.05em]">
              <span className="relative block text-main">
                JEEWANTHA
                <span className="shimmer-line absolute -bottom-1 left-0 h-[2px] w-full opacity-80" />
              </span>
              <span className="mt-1 block text-[clamp(1.35rem,4.4vw,3.4rem)] tracking-[0.02em] text-transparent [-webkit-text-stroke:1px_var(--accent)] drop-shadow-[0_0_25px_var(--glow)]">
                JAYAWARDHANA
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-7 flex min-h-7 flex-wrap items-center gap-3 font-mono text-xs sm:text-sm">
              <span className="text-bat">&gt;</span>
              <span className="uppercase tracking-[0.16em] text-muted">I build as a</span>
              <span className="font-bold text-bat">
                {typed}
                <span className="ml-0.5 animate-caret">|</span>
              </span>
            </div>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Software engineering undergrad and graphic designer based in Sri Lanka. I bridge the
              gap between <span className="text-main">code</span> and{' '}
              <span className="text-main">design</span> — with a little Gotham drama.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="clip-corner glow-btn inline-flex items-center gap-3 bg-bat px-8 py-4 font-display text-xs font-extrabold uppercase tracking-[0.15em] text-on-accent hover:bg-bat-soft"
              >
                View my work <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/Jeewantha_CV.pdf"
                download="Jeewantha_Jayawardhana_CV.pdf"
                className="clip-corner inline-flex items-center gap-3 border border-bat/50 px-8 py-4 font-display text-xs font-extrabold uppercase tracking-[0.15em] text-bat transition-colors hover:bg-bat hover:text-on-accent"
              >
                Download CV <Download className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-5 border-t border-line pt-6">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-extrabold text-main">{stat.value}</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-1.5">
              {[0, 1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className="h-3 w-1 animate-pulse rounded-full bg-bat/80"
                  style={{ animationDelay: `${bar * 130}ms` }}
                />
              ))}
              <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.25em] text-muted">
                Signal strong
              </span>
            </div>
          </Reveal>
        </div>

        {/* Portrait */}
        <Reveal delay={200} className="relative mx-auto w-[220px] sm:w-[300px] lg:w-[380px]">
          <div className="orbit pointer-events-none absolute -inset-6 sm:-inset-8" />
          <div
            className="orbit pointer-events-none absolute -inset-3 sm:-inset-4"
            style={{ animationDirection: 'reverse', animationDuration: '18s' }}
          />
          <div className="relative -rotate-2 rounded-[50%] border-4 border-bat/40 bg-panel p-1.5 shadow-[0_35px_90px_-35px_var(--glow)] transition-transform duration-700 hover:rotate-0">
            <div className="relative aspect-square overflow-hidden rounded-[50%] bg-surface">
              <img
                src="/profile.jpeg"
                alt="Jeewantha Jayawardhana"
                className="h-full w-full object-cover object-center grayscale-[35%] transition-all duration-700 hover:scale-105 hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[50%]">
                <div className="animate-scan absolute inset-x-0 h-1/3 bg-gradient-to-b from-transparent via-bat/[0.06] to-transparent" />
              </div>
              <div className="absolute inset-x-5 bottom-6 flex items-center justify-between sm:inset-x-7 sm:bottom-8">
                <span className="font-mono text-[9px] tracking-[0.14em] text-bat drop-shadow sm:text-[10px] sm:tracking-[0.18em]">
                  JEEWANTHA // 2026
                </span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-bat text-on-accent sm:h-8 sm:w-8">
                  <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
              </div>
            </div>
          </div>

          <div className="animate-float absolute -bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-bat/30 bg-panel/95 px-3 py-2.5 shadow-xl backdrop-blur sm:-bottom-6 sm:px-4 sm:py-3">
            <p className="font-mono text-[9px] tracking-[0.25em] text-muted">CURRENT MODE</p>
            <p className="mt-1 flex items-center gap-2 font-display text-xs font-bold text-bat sm:text-sm">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-bat animate-pulse-dot" />
              <span className="sm:hidden">DESIGN × CODE</span>
              <span className="hidden sm:inline">DESIGN × CODE × CLOUD</span>
            </p>
          </div>
          <div
            className="animate-float absolute -right-3 -top-5 hidden rounded-xl border border-line bg-panel/95 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-muted backdrop-blur sm:block sm:-right-8"
            style={{ animationDelay: '-3s' }}
          >
            GOTHAM, LK
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted">
        <span className="font-mono text-[9px] tracking-[0.4em]">SCROLL</span>
        <span className="h-10 w-px bg-gradient-to-b from-bat to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
