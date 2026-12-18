import React, { useMemo, useState } from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import CaseFileConsole from './CaseFileConsole';
import { ArrowUpRight } from './Icons';
import { projects, projectFilters } from '../data';

const ProjectCard = ({ project, index, onSelect }) => {
  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = (event) => {
    event.currentTarget.style.setProperty('--ry', '0deg');
    event.currentTarget.style.setProperty('--rx', '0deg');
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="tilt-card spotlight group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-panel text-left hover:border-bat/60"
    >
      <div className="relative aspect-video overflow-hidden bg-panel">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent opacity-80" />
        <span className="pointer-events-none absolute -bottom-5 right-2 font-display text-8xl font-extrabold leading-none text-transparent opacity-25 [-webkit-text-stroke:1px_var(--accent)]">
          0{index + 1}
        </span>
        <span className="absolute left-4 top-4 rounded-full border border-bat/30 bg-panel/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-bat backdrop-blur">
          {project.category}
        </span>
        <span className="absolute right-4 top-4 font-mono text-[10px] text-main/60">
          0{index + 1}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-bat/70">{project.type}</p>
        <h3 className="mt-2 font-display text-xl font-bold text-main transition-colors group-hover:text-bat">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.split(',').map((item) => (
            <span
              key={item.trim()}
              className="rounded-md border border-line bg-soft px-2 py-1 font-mono text-[9px] text-muted"
            >
              {item.trim()}
            </span>
          ))}
        </div>

        <span className="mt-6 flex items-center justify-between border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-bat">
          View details
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
};

const Projects = ({ onSelect }) => {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesFilter = filter === 'All' || project.category === filter;
      const haystack = [project.title, project.type, project.category, project.description, project.tech]
        .join(' ')
        .toLowerCase();
      return matchesFilter && (!needle || haystack.includes(needle));
    });
  }, [filter, query]);

  return (
    <section id="projects" className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          index="03"
          kicker="SELECTED WORK"
          title="FEATURED"
          highlight="PROJECTS"
          description="Twelve case files — apps, interfaces and experiments, each one a different problem solved. Search the archive or open a dossier."
        />

        <CaseFileConsole query={query} onQueryChange={setQuery} count={visible.length} />

        <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
          {projectFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-all ${
                filter === item
                  ? 'border-bat bg-bat text-on-accent shadow-[0_0_18px_var(--glow)]'
                  : 'border-line text-muted hover:border-bat/40 hover:text-bat'
              }`}
            >
              {item}
            </button>
          ))}
        </Reveal>

        {visible.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, index) => (
              <Reveal key={project.id} delay={(index % 3) * 70}>
                <ProjectCard project={project} index={index} onSelect={onSelect} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="animate-fade rounded-2xl border border-dashed border-line py-16 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-bat">No case files found</p>
            <p className="mt-3 text-sm text-muted">Try another keyword or reset the archive.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('All');
              }}
              className="mt-5 rounded-full border border-bat/40 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bat transition-colors hover:bg-bat hover:text-on-accent"
            >
              Reset search
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
