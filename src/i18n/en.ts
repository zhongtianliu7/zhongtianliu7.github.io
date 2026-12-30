import type { SiteDictionary } from './types';

export const en: SiteDictionary = {
  htmlLang: 'en',
  skipToContent: 'Skip to content',
  brandHomeAria: 'MID Home',
  navAria: 'Primary navigation',
  pageNavAria: 'Page navigation',
  traitsAria: 'Personal traits',
  portalAria: 'Direct page directory',
  interestsListAria: 'List of interests',
  nav: {
    home: 'Home',
    about: 'About',
    interests: 'Interests',
    explore: 'Explore',
  },
  languageSwitch: {
    ariaLabel: '切换至中文',
    title: '切换至中文',
  },
  themeToggle: {
    toLightLabel: 'Light',
    toDarkLabel: 'Dark',
    toLightAria: 'Switch to light mode',
    toDarkAria: 'Switch to dark mode',
  },
  meta: {
    home: {
      title: 'MID — A Personal Space for Learning, Exploration, and Life',
      description:
        'Personal website of MID: interested in technology and AI, grounded in self-discipline, and passionate about sport and life.',
    },
    about: {
      title: 'About — MID',
      description:
        'About MID: focused on learning and research in electronic information and signal processing, curious about AI tools, self-disciplined and active.',
    },
    interests: {
      title: 'Interests — MID',
      description:
        'Interests beyond technology: football, billiards, badminton, fitness, calligraphy, and travel.',
    },
    explore: {
      title: 'Explorations — MID',
      description:
        'Current directions in research, study, and technology: ISAC, AFDM, MIMO, MATLAB/Python scientific computing, and AI tools.',
    },
    fitness: {
      title: 'Fitness Movement Guide — MID',
      description:
        'Strength training movement guide with 48 multi-angle biomechanical visualizations across chest, back, shoulders, arms, abs, and legs.',
    },
  },
  home: {
    eyebrow: 'WELCOME · PERSONAL SPACE',
    title: 'Welcome to my personal space',
    lead: 'Interested in technology and AI, grounded in self-discipline, and passionate about sport and life.',
    canvasHint: 'Select any section below to jump directly to its page',
    portals: [
      {
        page: 'about',
        index: '01 / ABOUT',
        title: 'About Me',
        description: 'Personal profile, traits & focus',
      },
      {
        page: 'interests',
        index: '02 / INTERESTS',
        title: 'Interests',
        description: 'Football, billiards, badminton, fitness, calligraphy & travel',
      },
      {
        page: 'explore',
        index: '03 / EXPLORATION',
        title: 'Explorations',
        description: 'ISAC · AFDM · MIMO, scientific computing & AI',
      },
    ],
  },
  about: {
    kicker: '01 · About Me',
    captionEn: 'PROFILE / MID',
    title: 'Learning, movement & life',
    leadCopy:
      'Currently focused on learning and research in electronic information and signal processing, while staying curious about emerging technology and AI tools.',
    secondaryCopy:
      'Self-discipline and a love of sport are core parts of who I am. Football, billiards, badminton, and fitness keep me active, while calligraphy and travel round out my interests beyond technology.',
    prevLabel: 'Back to Home',
    nextLabel: 'Next: Interests',
  },
  interests: {
    kicker: '02 · Interests',
    captionEn: 'BEYOND TECHNOLOGY',
    title: 'Interests beyond technology',
    subtitle: 'Sport brings rhythm and energy; calligraphy and travel broaden everyday life.',
    fitnessLinkHint: 'Movement guide',
    prevLabel: 'Previous: About',
    nextLabel: 'Next: Explorations',
  },
  fitness: {
    kicker: '02-A · Fitness Guide',
    captionEn: 'BIOMECHANICS',
    title: 'Strength movement guide',
    subtitle:
      'Multi-angle biomechanical views and concise form cues with target muscle illumination on contraction.',
    search: 'Exercise, muscle, equipment or grip',
    searchHint: 'Find an exercise',
    clearSearch: 'Clear search',
    noResults: 'No exercises found',
    noFavorites: 'No starred exercises yet. Tap ☆ on any card to save it here.',
    reset: 'Show all exercises',
    count: 'Matches',
    link: 'Copy link to this exercise',
    linkCopied: 'Link copied',
    starAdd: 'Star as favorite',
    starRemove: 'Remove from favorites',
    backToTop: 'Back to top',
    allTab: 'All',
    favoritesTab: 'Favorites',
    primaryLabel: 'Primary Muscle',
    synergistLabel: 'Synergists',
    glowPhaseLabel: 'Muscle Pulse',
    pauseLabel: 'Pause',
    playLabel: 'Play',
    playerExpand: 'Expand demo',
    playerClose: 'Close demo',
    playerProgress: 'Rep progress',
    playerSpeed: 'Playback speed',
    playerMuscles: 'Muscles',
    autoCycleLabel: 'Auto Cam',
    cuesHeading: 'Form Cues',
    angleSwitchAria: 'Switch camera angle',
    backToInterests: 'Back: Interests',
    nextExplore: 'Next: Explorations',
  },
  explore: {
    kicker: '03 · Current Explorations',
    captionEn: 'RESEARCH & TECH',
    title: 'Always exploring',
    subtitle: 'Current directions in research, study, and technology.',
    prevLabel: 'Previous: Interests',
    nextLabel: 'Back to Home',
  },
  footer: {
    tagline: 'A personal space for learning, exploration, and life.',
    copyEmailAria: 'Copy email address',
    copyEmailCopied: 'Copied',
  },
};
