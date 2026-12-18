import React, { useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, CloseIcon, ExternalLink } from './Icons';
import { artworks } from '../data';
import { useBodyScrollLock, useEscapeKey } from '../hooks';

const Overlay = ({ children, onClose, label }) => (
  <div
    role="dialog"
    aria-modal="true"
    aria-label={label}
    onClick={onClose}
    className="animate-fade fixed inset-0 z-[200] flex items-center justify-center bg-panel/90 p-4 backdrop-blur-xl sm:p-8"
  >
    <div className="animate-pop relative w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
      {children}
    </div>
  </div>
);

export const ProjectModal = ({ project, onClose }) => {
  useBodyScrollLock(true);
  useEscapeKey(onClose);

  const sourceLabel = project.type.includes('Figma') ? 'Open Figma Design' : 'View Source Code';

  return (
    <Overlay onClose={onClose} label={`${project.title} details`}>
      <div className="bracket-card relative max-h-[90vh] overflow-y-auto rounded-[28px] border border-bat/30 bg-panel shadow-[0_0_90px_-25px_var(--glow)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-line bg-panel/80 text-bat transition-transform hover:scale-110 sm:right-6 sm:top-6"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="relative aspect-video overflow-hidden border-b border-line bg-panel">
          <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-panel/70 to-transparent" />
        </div>

        <div className="p-6 sm:p-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-bat">
            {project.type}
          </p>
          <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-main sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>

          <div className="mt-7 rounded-2xl border border-line bg-panel/50 p-5">
            <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.28em] text-bat/70">
              Technologies used
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.split(',').map((item) => (
                <span
                  key={item.trim()}
                  className="rounded-md border border-bat/20 bg-bat/5 px-3 py-1.5 font-mono text-[10px] text-bat"
                >
                  {item.trim()}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="clip-corner glow-btn flex flex-1 items-center justify-center gap-2 bg-bat px-6 py-4 font-display text-xs font-extrabold uppercase tracking-[0.15em] text-on-accent hover:bg-bat-soft"
            >
              {sourceLabel}
              {project.type.includes('Figma') ? (
                <ExternalLink className="h-4 w-4" />
              ) : (
                <ArrowUpRight className="h-4 w-4" />
              )}
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="clip-corner flex flex-1 items-center justify-center gap-2 border border-bat/50 px-6 py-4 font-display text-xs font-extrabold uppercase tracking-[0.15em] text-bat transition-colors hover:bg-bat hover:text-on-accent"
              >
                Live demo <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-line px-6 py-4 font-display text-xs font-extrabold uppercase tracking-[0.15em] text-muted transition-colors hover:border-bat/40 hover:text-bat"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </Overlay>
  );
};

export const ArtworkModal = ({ index, onClose, onPrev, onNext, onSelect }) => {
  useBodyScrollLock(true);
  useEscapeKey(onClose);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onPrev, onNext]);

  const artwork = artworks[index];

  return (
    <Overlay onClose={onClose} label={`Artwork ${artwork.id}`}>
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bat">
            Artwork {String(artwork.id).padStart(2, '0')} / {String(artworks.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close artwork"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-bat transition-transform hover:scale-110"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 sm:gap-5">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous artwork"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-bat transition-colors hover:border-bat/60 hover:bg-bat/10 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <img
            src={artwork.src}
            alt={`Digital artwork ${artwork.id}`}
            className="max-h-[70vh] min-w-0 rounded-xl border border-line object-contain shadow-2xl"
          />
          <button
            type="button"
            onClick={onNext}
            aria-label="Next artwork"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-bat transition-colors hover:border-bat/60 hover:bg-bat/10 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex justify-center gap-2">
          {artworks.map((item, dotIndex) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(dotIndex)}
              aria-label={`Go to artwork ${item.id}`}
              className={`h-1.5 rounded-full transition-all ${
                dotIndex === index ? 'w-7 bg-bat' : 'w-1.5 bg-muted/30 hover:bg-muted/50'
              }`}
            />
          ))}
        </div>
      </div>
    </Overlay>
  );
};
