import React from 'react';
import { BatIcon, Facebook, Github, Instagram, Linkedin } from './Icons';
import { socialLinks } from '../data';

const SOCIAL_ICONS = {
  FACEBOOK: Facebook,
  INSTAGRAM: Instagram,
  LINKEDIN: Linkedin,
  GITHUB: Github,
};

const Footer = () => (
  <footer className="relative border-t border-line bg-surface px-5 pb-10 pt-16 sm:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-3">
            <BatIcon className="h-8 w-8 text-bat" />
            <span className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              JEEWANTHA<span className="text-bat">.</span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            Designed in Figma. Built with code. Powered by late nights, good music and an unhealthy
            love of detail.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {socialLinks.map((social) => {
            const Icon = SOCIAL_ICONS[social.name];
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition-all hover:-translate-y-1 hover:border-bat/50 hover:text-bat"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-14 flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row">
        <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">
          © 2026 Jeewantha Jayawardhana · All rights reserved
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted">
          Made in Gotham, Sri Lanka <span className="text-bat">✦</span>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
