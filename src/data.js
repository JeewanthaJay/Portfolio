export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'artworks', label: 'Art' },
  { id: 'contact', label: 'Contact' },
];

export const sectionIds = navItems.map((item) => item.id);

export const roles = [
  'Creative Developer',
  'Full Stack Developer',
  'UI/UX Designer',
  'Digital Artist',
  'Problem Solver',
];

export const skills = [
  { name: 'HTML / CSS', level: '90%' },
  { name: 'JavaScript', level: '85%' },
  { name: 'React / React Native', level: '85%' },
  { name: 'Tailwind CSS', level: '90%' },
  { name: 'Java', level: '80%' },
  { name: 'Python', level: '85%' },
  { name: 'Figma (UI/UX)', level: '95%' },
  { name: 'Adobe Photoshop', level: '85%' },
  { name: 'Digital Art', level: '80%' },
  { name: 'Problem Solving', level: '90%' },
];

export const projects = [
  {
    id: 1,
    title: 'UniMaps',
    type: 'Android Application',
    category: 'Mobile',
    description: 'A comprehensive campus navigation Android application using real-time location tracking.',
    tech: 'Java, Google Maps API, Firebase',
    image: '/unimaps.png',
    link: 'https://github.com/JeewanthaJay/UniMaps-Android-App',
  },
  {
    id: 2,
    title: 'voteX App and Web',
    type: 'Full-Stack App & Web',
    category: 'Full Stack',
    description: 'Secure online voting system with separate dashboards for voters and admins.',
    tech: 'Java, MySQL, React Native, React',
    image: '/votex-ui.png',
    link: 'https://github.com/Voteapp-Project',
  },
  {
    id: 3,
    title: 'CampusMatrix App',
    type: 'Utility App',
    category: 'Mobile',
    description: 'Student productivity tool featuring a study planner, flashcards, and library manager.',
    tech: 'React Native, SQLite',
    image: '/matrix-app.jpg',
    link: 'https://github.com/CampusMatrix-Org',
  },
  {
    id: 4,
    title: '3D Model Web App',
    type: 'Web Application',
    category: 'Web',
    description: 'Interactive browser-based platform for viewing and manipulating 3D models.',
    tech: 'React, Three.js',
    image: '/3d-web.jpg',
    link: 'https://github.com/JeewanthaJay/ferrari-3d-experience',
    demo: 'https://ferrari-3d-experience.vercel.app',
  },
  {
    id: 5,
    title: 'RailPass',
    type: 'Figma UI Set',
    category: 'Design',
    description: 'Modern UI/UX design for a railway ticketing system with a seamless booking flow.',
    tech: 'Figma, UI/UX Design',
    image: '/railpass-ui.jpg',
    link: 'https://www.figma.com/design/dkjHDYyFmbyxELUg99iDwF/RailPass?node-id=0-1&p=f&t=kaVqrpJBOgiVUYtK-0',
  },
  {
    id: 6,
    title: 'voteX UI Kit',
    type: 'Figma UI Set',
    category: 'Design',
    description: 'Comprehensive UI kit for the voteX platform, focused on friendly election interfaces.',
    tech: 'Figma, UI/UX Design',
    image: '/votex-ui.png',
    link: 'https://www.figma.com/design/Tr3mp0Ha2y6UoLGx4hyL1b/voting-app?node-id=0-1&p=f&t=WGtMUmQwuZmxdCrG-0',
  },
  {
    id: 7,
    title: 'CampusMatrix UI',
    type: 'Figma UI Set',
    category: 'Design',
    description: 'Visual design system for the CampusMatrix ecosystem with clean typography.',
    tech: 'Figma, UI/UX Design',
    image: '/matrix-app.jpg',
    link: 'https://www.figma.com/design/A5DapMRp0HQt3XrhvqBGLJ/CM-UIs?node-id=0-1&p=f&t=soEjGagXknEOA83K-0',
  },
  {
    id: 8,
    title: 'ASTRO Web',
    type: 'Animated Web Application',
    category: 'Web',
    description: 'Highly interactive, single-page scrolling animated website with smooth transitions.',
    tech: 'React, Framer Motion, Tailwind CSS',
    image: '/astro.jpg',
    link: 'https://github.com/JeewanthaJay/Astro-Web',
    demo: 'https://astro-web-beta.vercel.app',
  },
  {
    id: 9,
    title: 'SafeMsg',
    type: 'Privacy Tool',
    category: 'Web',
    description: 'A private scam and link checker for Sri Lanka — every check runs in your browser, nothing is ever uploaded.',
    tech: 'HTML, CSS, JavaScript',
    image: '/safemsg-card.png',
    link: 'https://github.com/JeewanthaJay/safemsg',
    demo: 'https://safemsg-lime.vercel.app',
  },
  {
    id: 10,
    title: 'OUSL Student Management',
    type: 'Cloud System',
    category: 'Full Stack',
    description: 'Student management system built for OUSL Cloud Computing with DevSecOps automation and AWS deployment.',
    tech: 'Java, AWS, DevSecOps',
    image: '/ousl-student-management-card.png',
    link: 'https://github.com/JeewanthaJay/ousl-student-management',
  },
  {
    id: 11,
    title: 'Ceylon Racing F1',
    type: 'Racing Experience',
    category: 'Web',
    description: 'A high-octane Formula 1 themed web experience built around speed, motion and immersive visuals.',
    tech: 'React, Vite, CSS',
    image: '/ceylon-racing-f1-card.png',
    link: 'https://github.com/JeewanthaJay/ceylon-racing-f1',
    demo: 'https://ceylon-racing-f1.vercel.app',
  },
  {
    id: 12,
    title: 'Maison Lumière',
    type: 'E-commerce Concept',
    category: 'Web',
    description: 'An elegant cosmetics storefront concept with refined product storytelling and a tactile visual language.',
    tech: 'React, Vite, Tailwind CSS',
    image: '/cosmetic-web-page-card.png',
    link: 'https://github.com/JeewanthaJay/cosmetic-web-page',
    demo: 'https://cosmetic-web-page-sage.vercel.app',
  },
];

export const projectFilters = ['All', 'Mobile', 'Web', 'Design', 'Full Stack'];

/** Shown instantly, then replaced by a live GitHub fetch when available. */
export const githubFallback = [
  {
    name: 'safemsg',
    description: 'Simple, private scam & link checker prototype for Sri Lanka.',
    url: 'https://github.com/JeewanthaJay/safemsg',
    language: 'HTML',
    updated: '2026-12-16T08:31:58Z',
    stars: 0,
  },
  {
    name: 'ousl-student-management',
    description: 'OUSL Cloud Computing – Student Management System with DevSecOps and AWS',
    url: 'https://github.com/JeewanthaJay/ousl-student-management',
    language: 'Java',
    updated: '2026-12-14T04:47:08Z',
    stars: 0,
  },
  {
    name: 'ceylon-racing-f1',
    description: 'High-energy Formula 1 themed web experience.',
    url: 'https://github.com/JeewanthaJay/ceylon-racing-f1',
    language: 'JavaScript',
    updated: '2025-11-24T21:08:26Z',
    stars: 0,
  },
];

export const artworks = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  src: `/artwork-${index + 1}.jpeg`,
}));

export const socialLinks = [
  { name: 'FACEBOOK', short: 'FB', url: 'https://web.facebook.com/jeewantha.jayawardana.5/' },
  {
    name: 'INSTAGRAM',
    short: 'IG',
    url: 'https://www.instagram.com/__.dr.doom.__?igsh=MWdnM285cTk5aGI1MQ%3D%3D&utm_source=qr',
  },
  {
    name: 'LINKEDIN',
    short: 'IN',
    url: 'https://www.linkedin.com/in/jeewantha-jayawardhana-2b0131383?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
  },
  { name: 'GITHUB', short: 'GH', url: 'https://github.com/JeewanthaJay' },
];

export const emailAddress = 'jayawardhanajeewantha@gmail.com';
