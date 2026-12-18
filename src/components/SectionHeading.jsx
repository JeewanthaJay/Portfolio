import React from 'react';
import Reveal from './Reveal';

const SectionHeading = ({ index, kicker, title, highlight, description, align = 'center' }) => {
  const centered = align === 'center';

  return (
    <Reveal className={`mb-14 md:mb-20 ${centered ? 'text-center' : 'text-left'}`}>
      <div className={`mb-5 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
        <span className="h-px w-8 bg-bat/70" />
        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-bat sm:text-[11px]">
          {index} / {kicker}
        </span>
        <span className="h-px w-8 bg-bat/70" />
      </div>
      <h2 className="font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-6xl">
        {title} {highlight && <span className="text-bat text-glow">{highlight}</span>}
      </h2>
      <div className={`shimmer-line mt-6 h-px w-24 ${centered ? 'mx-auto' : ''}`} aria-hidden="true" />
      {description && (
        <p
          className={`mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base ${centered ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
};

export default SectionHeading;
