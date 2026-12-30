export type Locale = 'zh' | 'en';

export type NavKey = 'home' | 'about' | 'interests' | 'explore';

export type PageKey = NavKey | 'fitness';

export type LocalizedText = Record<Locale, string>;

export type InterestIconId =
  | 'football'
  | 'billiards'
  | 'badminton'
  | 'fitness'
  | 'calligraphy'
  | 'travel';

export type ExploreSymbolId = 'signal' | 'code' | 'ai';

export interface PageMeta {
  title: string;
  description: string;
}

export interface SiteDictionary {
  htmlLang: string;
  skipToContent: string;
  brandHomeAria: string;
  navAria: string;
  pageNavAria: string;
  traitsAria: string;
  portalAria: string;
  interestsListAria: string;
  nav: Record<NavKey, string>;
  languageSwitch: {
    ariaLabel: string;
    title: string;
  };
  themeToggle: {
    toLightLabel: string;
    toDarkLabel: string;
    toLightAria: string;
    toDarkAria: string;
  };
  meta: Record<PageKey, PageMeta>;
  home: {
    eyebrow: string;
    title: string;
    lead: string;
    canvasHint: string;
    portals: Array<{
      page: Exclude<PageKey, 'home'>;
      index: string;
      title: string;
      description: string;
    }>;
  };
  about: {
    kicker: string;
    captionEn: string;
    title: string;
    leadCopy: string;
    secondaryCopy: string;
    prevLabel: string;
    nextLabel: string;
  };
  interests: {
    kicker: string;
    captionEn: string;
    title: string;
    subtitle: string;
    fitnessLinkHint: string;
    prevLabel: string;
    nextLabel: string;
  };
  fitness: {
    kicker: string;
    captionEn: string;
    title: string;
    subtitle: string;
    search: string;
    searchHint: string;
    clearSearch: string;
    noResults: string;
    noFavorites: string;
    reset: string;
    count: string;
    link: string;
    linkCopied: string;
    starAdd: string;
    starRemove: string;
    backToTop: string;
    allTab: string;
    favoritesTab: string;
    primaryLabel: string;
    synergistLabel: string;
    glowPhaseLabel: string;
    pauseLabel: string;
    playLabel: string;
    playerExpand: string;
    playerClose: string;
    playerProgress: string;
    playerSpeed: string;
    playerMuscles: string;
    autoCycleLabel: string;
    cuesHeading: string;
    angleSwitchAria: string;
    backToInterests: string;
    nextExplore: string;
  };
  explore: {
    kicker: string;
    captionEn: string;
    title: string;
    subtitle: string;
    prevLabel: string;
    nextLabel: string;
  };
  footer: {
    tagline: string;
    copyEmailAria: string;
    copyEmailCopied: string;
  };
}
