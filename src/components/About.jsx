import React from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { CodeIcon, PaletteIcon, Sparkles } from './Icons';

const PRINCIPLES = [
  {
    icon: CodeIcon,
    title: 'Engineer',
    text: 'Clean architecture, practical code, and solutions that survive real users.',
  },
  {
    icon: PaletteIcon,
    title: 'Designer',
    text: 'Interfaces that guide the eye, respect the content, and reward detail.',
  },
  {
    icon: Sparkles,
    title: 'Explorer',
    text: 'From 3D scenes to full-stack systems — always curious, never static.',
  },
];

const DOSSIER = [
  ['Status', 'Available for work'],
  ['Base', 'Sri Lanka · Remote'],
  ['Focus', 'Full-stack × design'],
  ['Clearance', 'Open to collaborations'],
];

const BARCODE = [2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 1, 4, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 2];

const About = () => (
  <section id="about" className="relative px-5 py-24 sm:px-8 md:py-32">
    <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
    <div className="relative mx-auto max-w-7xl">
      <SectionHeading
        index="01"
        kicker="ORIGIN STORY"
        title="BEHIND THE"
        highlight="MASK"
        description="An engineer who designs, and a designer who ships. Here's the person behind the terminal."
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        {/* Identity dossier */}
        <Reveal className="bracket-card spotlight relative overflow-hidden rounded-[32px] border border-line bg-panel p-7 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-bat">
                // Identity file
              </p>
              <p className="mt-2 font-display text-xl font-extrabold uppercase tracking-tight text-main sm:text-2xl">
                Jeewantha Jay
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-bat/40 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-bat">
              Active
            </span>
          </div>

          <div className="relative mx-auto my-10 grid h-40 w-40 place-items-center">
            <div className="orbit absolute -inset-6" />
            <div
              className="orbit absolute -inset-2"
              style={{ animationDirection: 'reverse', animationDuration: '17s' }}
            />
            <div className="grid h-32 w-32 place-items-center rounded-[50%] border border-bat/40 bg-bat/5 shadow-[0_0_60px_-20px_var(--glow)]">
              <span className="font-display text-5xl font-extrabold tracking-tighter text-bat">
                JJ
              </span>
            </div>
          </div>

          <dl className="grid gap-3 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.15em]">
            {DOSSIER.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-4">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right text-main">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex h-7 items-end gap-[3px] opacity-70" aria-hidden="true">
            {BARCODE.map((width, index) => (
              <span
                key={index}
                className="h-full bg-bat"
                style={{ width: `${width}px`, opacity: index % 3 === 0 ? 0.9 : 0.45 }}
              />
            ))}
          </div>
        </Reveal>

        {/* Narrative + principles */}
        <Reveal delay={100} className="flex flex-col gap-5">
          <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m Jeewantha — a software engineering undergrad and graphic designer based in Sri
            Lanka. I like the space where <span className="text-main">precise code</span> meets{' '}
            <span className="text-main">intentional design</span>: a button that feels right, a
            layout that loads fast, a system that still makes sense six months later.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {PRINCIPLES.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <div
                  key={principle.title}
                  className="bracket-card spotlight group flex flex-col rounded-2xl border border-line bg-panel/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-bat/50"
                  style={{ transitionDelay: `${index * 60}ms` }}
                >
                  <Icon className="h-6 w-6 text-bat" />
                  <h3 className="mt-5 font-display text-sm font-extrabold uppercase tracking-[0.12em] text-main transition-colors group-hover:text-bat">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{principle.text}</p>
                </div>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/60 p-6 sm:p-7">
            <div className="absolute right-5 top-5 font-mono text-[9px] tracking-[0.3em] text-bat/70">
              // DIRECTIVE 001
            </div>
            <p className="max-w-lg font-display text-xl font-bold leading-snug text-main sm:text-2xl">
              Build things that feel alive — and work everywhere.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
              Mobile, web, cloud, or canvas. If it solves a real problem and feels good to use,
              I&apos;m interested.
            </p>
            <div className="shimmer-line mt-6 h-px w-full" />
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
