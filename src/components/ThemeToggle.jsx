import React from 'react';
import { MoonIcon, SunIcon } from './Icons';

const ThemeToggle = ({ theme, onToggle }) => {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className="group relative grid h-10 w-10 place-items-center overflow-hidden rounded-lg border border-line text-bat transition-all hover:border-bat/60 hover:bg-soft"
    >
      <span className="absolute inset-0 bg-bat/0 transition-colors group-hover:bg-bat/10" />
      {isDark ? (
        <SunIcon className="relative h-5 w-5" />
      ) : (
        <MoonIcon className="relative h-5 w-5" />
      )}
    </button>
  );
};

export default ThemeToggle;
