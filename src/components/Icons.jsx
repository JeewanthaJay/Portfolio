import React from 'react';

const Line = ({ children, className = 'w-5 h-5', ...rest }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

export const BatIcon = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17 16c.74-2.286 2.778-3.762 5-3-.173-2.595.13-5.314-2-7.5-1.708 2.648-3.358 2.557-5 2.5v-4l-3 2-3-2v4c-1.642.057-3.292.148-5-2.5-2.13 2.186-1.827 4.905-2 7.5 2.222-.762 4.26.714 5 3 2.593 0 3.889.952 5 4 1.111-3.048 2.407-4 5-4Z" />
  </svg>
);

export const ArrowRight = (props) => (
  <Line {...props}>
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </Line>
);
export const ArrowUpRight = (props) => (
  <Line {...props}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Line>
);
export const ArrowUp = (props) => (
  <Line {...props}>
    <path d="M12 19V5m-6 6 6-6 6 6" />
  </Line>
);
export const Download = (props) => (
  <Line {...props}>
    <path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3" />
  </Line>
);
export const Mail = (props) => (
  <Line {...props}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="m3 6.5 9 6.5 9-6.5" />
  </Line>
);
export const Github = (props) => (
  <Line {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.4 13.4 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </Line>
);
export const Linkedin = (props) => (
  <Line {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </Line>
);
export const Instagram = (props) => (
  <Line {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
    <path d="M17.5 6.5h.01" />
  </Line>
);
export const Facebook = (props) => (
  <Line {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </Line>
);
export const MenuIcon = (props) => (
  <Line {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Line>
);
export const CloseIcon = (props) => (
  <Line {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Line>
);
export const ChevronLeft = (props) => (
  <Line {...props}>
    <path d="m15 18-6-6 6-6" />
  </Line>
);
export const ChevronRight = (props) => (
  <Line {...props}>
    <path d="m9 18 6-6-6-6" />
  </Line>
);
export const Sparkles = (props) => (
  <Line {...props}>
    <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
    <path d="m19 15 .7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7L19 15Z" />
  </Line>
);
export const CodeIcon = (props) => (
  <Line {...props}>
    <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12" />
  </Line>
);
export const PaletteIcon = (props) => (
  <Line {...props}>
    <path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 0-4H12a2 2 0 0 1 0-4h1.5a2 2 0 0 0 0-4H12a2 2 0 0 1 0-4Z" />
    <path d="M7.5 11h.01M10 7.5h.01M15 7.5h.01" />
  </Line>
);
export const MapPin = (props) => (
  <Line {...props}>
    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Line>
);
export const Send = (props) => (
  <Line {...props}>
    <path d="m22 2-7 20-4-9-9-4 20-7Z" />
    <path d="M22 2 11 13" />
  </Line>
);
export const Check = (props) => (
  <Line {...props}>
    <path d="m5 12 5 5L20 7" />
  </Line>
);
export const Alert = (props) => (
  <Line {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v5m0 3h.01" />
  </Line>
);
export const Copy = (props) => (
  <Line {...props}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </Line>
);
export const Terminal = (props) => (
  <Line {...props}>
    <path d="m5 7 5 5-5 5M13 17h6" />
  </Line>
);
export const ExternalLink = (props) => (
  <Line {...props}>
    <path d="M14 4h6v6m0-6-9 9" />
    <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </Line>
);
export const SunIcon = (props) => (
  <Line {...props}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
  </Line>
);
export const MoonIcon = (props) => (
  <Line {...props}>
    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
  </Line>
);
export const RefreshIcon = (props) => (
  <Line {...props}>
    <path d="M20 11a8 8 0 1 0-2.3 6.4M20 5v6h-6" />
  </Line>
);
