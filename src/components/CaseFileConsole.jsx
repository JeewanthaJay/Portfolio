import React, { useEffect, useState } from 'react';
import { ArrowUpRight, RefreshIcon, Terminal } from './Icons';
import Reveal from './Reveal';
import { githubFallback, projects } from '../data';

const EXCLUDED = new Set([
  'Portfolio',
  'JeewanthaJay',
  'test1',
  'data-structures-algorithms-python',
]);
const CACHE_KEY = 'portfolio-github-repos';
const LANGUAGE_COLORS = {
  Java: '#e76f00',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  TypeScript: '#3178c6',
  Python: '#3572A5',
};

const normalize = (repo) => ({
  name: repo.name,
  description: repo.description || 'No description provided.',
  url: repo.html_url,
  language: repo.language || '—',
  updated: repo.updated_at,
});

const readCache = () => {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (cached?.repos?.length && Date.now() - cached.at < 60 * 60 * 1000) return cached.repos;
  } catch {
    /* storage unavailable */
  }
  return null;
};

const relativeDate = (iso) => {
  const days = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000));
  if (days === 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
};

const CaseFileConsole = ({ query, onQueryChange, count }) => {
  const [repos, setRepos] = useState(() => readCache() || githubFallback);
  const [status, setStatus] = useState(() => (readCache() ? 'cached' : 'syncing'));
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const load = async () => {
      setStatus('syncing');
      try {
        const response = await fetch(
          'https://api.github.com/users/JeewanthaJay/repos?sort=updated&per_page=100',
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error(`GitHub replied ${response.status}`);

        const data = await response.json();
        const latest = data
          .filter((repo) => !repo.fork && !EXCLUDED.has(repo.name))
          .slice(0, 3)
          .map(normalize);
        if (!latest.length) throw new Error('No repositories found');
        if (!active) return;

        setRepos(latest);
        setStatus('live');
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos: latest }));
        } catch {
          /* storage unavailable */
        }
      } catch (error) {
        if (!active || error.name === 'AbortError') return;
        setRepos(readCache() || githubFallback);
        setStatus('cached');
      }
    };

    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [refresh]);

  return (
    <Reveal className="mb-12 grid gap-4 lg:grid-cols-2">
      {/* Search console */}
      <div className="bracket-card relative overflow-hidden rounded-2xl border border-line bg-panel/60 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-bat">
            <Terminal className="h-4 w-4" /> Case file console
          </p>
          <span className="font-mono text-[9px] tracking-[0.2em] text-muted">v2.6</span>
        </div>

        <p className="mt-5 truncate font-mono text-[11px] text-muted">
          <span className="text-bat">gotham@portfolio:~$</span> query cases --match{' '}
          <span className="text-main">{query ? `"${query}"` : '""'}</span>
        </p>
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-line bg-surface/60 px-4 py-3">
          <span className="font-mono text-sm text-bat">&gt;</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="search cases — react, java, figma, design..."
            aria-label="Search case files"
            className="min-w-0 flex-1 bg-transparent font-mono text-xs text-main outline-none placeholder:text-muted"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className="font-mono text-[10px] uppercase tracking-[0.15em] text-bat hover:underline"
            >
              clear
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          <span aria-live="polite">
            <span className="text-bat">{String(count).padStart(2, '0')}</span> /{' '}
            {String(projects.length).padStart(2, '0')} case files found
          </span>
          <span>
            try{' '}
            <button
              type="button"
              onClick={() => onQueryChange('react')}
              className="text-bat hover:underline"
            >
              react
            </button>{' '}
            /{' '}
            <button
              type="button"
              onClick={() => onQueryChange('java')}
              className="text-bat hover:underline"
            >
              java
            </button>
          </span>
        </div>
      </div>

      {/* Live GitHub feed */}
      <div className="bracket-card relative overflow-hidden rounded-2xl border border-line bg-panel/60 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-bat">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bat/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-bat" />
            </span>
            Live from GitHub
          </p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-bat" aria-live="polite">
              {status === 'live' ? '● synced' : status === 'syncing' ? '◌ syncing' : '○ cached'}
            </span>
            <button
              type="button"
              onClick={() => setRefresh((value) => value + 1)}
              aria-label="Refresh GitHub repositories"
              className="grid h-7 w-7 place-items-center rounded-md border border-line text-muted transition-colors hover:border-bat/50 hover:text-bat"
            >
              <RefreshIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-line bg-surface/50 px-3 py-2.5 transition-colors hover:border-bat/50"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: LANGUAGE_COLORS[repo.language] || '#a1a1aa' }}
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-mono text-[11px] text-main transition-colors group-hover:text-bat">
                  {repo.name}
                </span>
                <span className="block truncate text-[10px] text-muted">{repo.description}</span>
              </span>
              <span className="hidden shrink-0 font-mono text-[9px] text-muted sm:block">
                {relativeDate(repo.updated)}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-bat" />
            </a>
          ))}
        </div>

        <p className="mt-3 font-mono text-[9px] tracking-[0.1em] text-muted">
          github.com/JeewanthaJay · newest updates first
        </p>
      </div>
    </Reveal>
  );
};

export default CaseFileConsole;
