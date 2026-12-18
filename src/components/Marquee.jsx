import React from 'react';
import { BatIcon } from './Icons';

const WORDS = ['CODE', 'DESIGN', 'CREATE', 'REPEAT'];

const Marquee = () => (
  <div className="relative select-none overflow-hidden border-y border-line bg-bat/[0.03] py-4">
    <div className="marquee-track">
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 items-center gap-8 px-8">
          {WORDS.map((word) => (
            <React.Fragment key={word}>
              <span className="font-display text-sm font-extrabold uppercase tracking-[0.28em] text-main/65 sm:text-lg">
                {word}
              </span>
              <BatIcon className="h-4 w-4 shrink-0 text-bat/40" />
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default Marquee;
