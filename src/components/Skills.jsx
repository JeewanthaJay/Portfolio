import React from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { Terminal } from './Icons';
import { skills } from '../data';

const TAGS = ['React', 'Tailwind', 'Figma', 'Java', 'Python'];

const Skills = () => (
  <section
    id="skills"
    className="relative border-y border-line bg-surface px-5 py-24 sm:px-8 md:py-32"
  >
    <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
    <div className="relative mx-auto max-w-7xl">
      <SectionHeading
        index="02"
        kicker="ARSENAL"
        title="THE"
        highlight="SKILLS"
        description="A toolkit built for turning ideas into interfaces — and interfaces into experiences."
        align="left"
      />

      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="space-y-7">
          <div className="bracket-card relative overflow-hidden rounded-3xl border border-line bg-panel p-6">
            <div className="mb-5 flex items-center gap-2 border-b border-line pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-bat/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
              <span className="ml-2 flex items-center gap-2 font-mono text-[10px] text-muted">
                <Terminal className="h-3.5 w-3.5" /> stack.log
              </span>
            </div>
            <pre className="overflow-x-auto font-mono text-[11px] leading-7 text-muted sm:text-xs">
              <span className="text-bat">const</span> jeewantha = {'{'}
              {'\n  '}role: <span className="text-emerald-400">'developer'</span>,
              {'\n  '}superpowers: [<span className="text-bat">'code'</span>,{' '}
              <span className="text-bat">'design'</span>],
              {'\n  '}fuel: <span className="text-emerald-400">'coffee &amp; chaos'</span>,
              {'\n  '}location: <span className="text-emerald-400">'Sri Lanka'</span>
              {'\n'}

              {'}'};
            </pre>
            <div className="mt-6 flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-bat/20 px-3 py-1 font-mono text-[10px] text-bat/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            I move between engineering and design with ease — shipping clean code, thoughtful
            interfaces, and the small details that make a product feel alive.
          </p>
        </Reveal>

        <Reveal delay={100} className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {skills.map((skill, index) => (
            <div key={skill.name} className="group">
              <div className="mb-3 flex items-end justify-between gap-3">
                <span className="text-sm font-semibold text-main transition-colors group-hover:text-bat">
                  {skill.name}
                </span>
                <span className="font-mono text-xs text-bat">{skill.level}</span>
              </div>
              <div className="h-[6px] overflow-hidden rounded-full bg-soft">
                <div
                  className="skill-fill h-full rounded-full bg-gradient-to-r from-bat/60 to-bat shadow-[0_0_14px_var(--glow)]"
                  style={{ '--level': skill.level, '--i': index }}
                />
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  </section>
);

export default Skills;
