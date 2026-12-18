import React from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { ArrowUpRight, PaletteIcon } from './Icons';
import { artworks } from '../data';

const Artworks = ({ onSelect }) => (
  <section
    id="artworks"
    className="relative border-y border-line bg-surface px-5 py-24 sm:px-8 md:py-32"
  >
    <div className="relative mx-auto max-w-7xl">
      <SectionHeading
        index="04"
        kicker="THE GALLERY"
        title="DIGITAL"
        highlight="ARTWORKS"
        description="When the code is done, the canvas begins. Click any piece to view it full screen."
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {artworks.map((art, index) => (
          <Reveal key={art.id} delay={(index % 4) * 70}>
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`View artwork ${art.id}`}
              className="spotlight group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-panel transition-colors duration-500 hover:border-bat/60"
            >
              <img
                src={art.src}
                alt={`Digital artwork ${art.id}`}
                className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-30" />
              <span className="absolute left-3 top-3 font-mono text-[10px] tracking-[0.2em] text-bat/80">
                {String(art.id).padStart(2, '0')}
              </span>
              <span className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-main opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="flex items-center gap-1.5">
                  <PaletteIcon className="h-3.5 w-3.5 text-bat" /> View art
                </span>
                <ArrowUpRight className="h-4 w-4 text-bat" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Artworks;
