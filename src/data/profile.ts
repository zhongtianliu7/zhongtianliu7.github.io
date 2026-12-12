import type { ExploreSymbolId, InterestIconId, LocalizedText } from '../i18n/types';

export interface TraitItem {
  id: string;
  label: LocalizedText;
}

export interface AboutFactItem {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
}

export interface InterestItem {
  id: InterestIconId;
  category: LocalizedText;
  title: LocalizedText;
  subtitleEn: string;
}

export interface ExplorationItem {
  id: ExploreSymbolId;
  index: string;
  title: LocalizedText;
  captionEn: string;
  description: LocalizedText;
  tags: LocalizedText[];
}

export type ContactIconId = 'github' | 'email';

export interface ContactLink {
  id: string;
  icon: ContactIconId;
  label: LocalizedText;
  ariaLabel: LocalizedText;
  href: string;
  external?: boolean;
}

export interface ProfileData {
  publicName: string;
  traits: TraitItem[];
  aboutFacts: AboutFactItem[];
  interests: InterestItem[];
  explorations: ExplorationItem[];
  /** Leave empty until real public contact or social links are provided; hidden automatically when empty. */
  contacts: ContactLink[];
}

/**
 * Centralized public profile information for MID.
 * Update this single file to adjust personal traits, focus areas, interests,
 * exploration topics, or future contact links across both Chinese and English pages.
 */
export const profile: ProfileData = {
  publicName: 'MID',
  traits: [
    {
      id: 'self-discipline',
      label: { zh: '自律', en: 'Self-discipline' },
    },
    {
      id: 'love-of-sport',
      label: { zh: '热爱运动', en: 'Love of sport' },
    },
  ],
  aboutFacts: [
    {
      id: 'focus',
      label: { zh: 'FOCUS / 方向', en: 'FOCUS' },
      value: {
        zh: '电子信息 · 信号处理与 AI',
        en: 'Electronic Information · Signal Processing & AI',
      },
    },
    {
      id: 'traits',
      label: { zh: 'TRAITS / 特点', en: 'TRAITS' },
      value: { zh: '自律 · 热爱运动', en: 'Self-disciplined · Active' },
    },
    {
      id: 'space',
      label: { zh: 'SPACE / 定位', en: 'SPACE' },
      value: {
        zh: '学习、探索与生活的个人空间',
        en: 'Personal space for learning, exploration & life',
      },
    },
  ],
  interests: [
    {
      id: 'football',
      category: { zh: '运动 · SPORT', en: 'SPORT' },
      title: { zh: '足球', en: 'Football' },
      subtitleEn: 'Football',
    },
    {
      id: 'billiards',
      category: { zh: '运动 · SPORT', en: 'SPORT' },
      title: { zh: '台球', en: 'Billiards' },
      subtitleEn: 'Billiards',
    },
    {
      id: 'badminton',
      category: { zh: '运动 · SPORT', en: 'SPORT' },
      title: { zh: '羽毛球', en: 'Badminton' },
      subtitleEn: 'Badminton',
    },
    {
      id: 'fitness',
      category: { zh: '运动 · SPORT', en: 'SPORT' },
      title: { zh: '健身', en: 'Fitness' },
      subtitleEn: 'Fitness',
    },
    {
      id: 'calligraphy',
      category: { zh: '人文 · ART', en: 'ART' },
      title: { zh: '书法', en: 'Calligraphy' },
      subtitleEn: 'Calligraphy',
    },
    {
      id: 'travel',
      category: { zh: '生活 · LIFE', en: 'LIFE' },
      title: { zh: '旅游', en: 'Travel' },
      subtitleEn: 'Travel',
    },
  ],
  explorations: [
    {
      id: 'signal',
      index: '01',
      title: { zh: '信号与通信', en: 'Signals & Communication' },
      captionEn: 'SIGNAL PROCESSING',
      description: {
        zh: '雷达通信一体化，以及雷达与无线通信信号处理',
        en: 'Integrated sensing and communication, radar and wireless signal processing',
      },
      tags: [
        { zh: 'ISAC', en: 'ISAC' },
        { zh: 'AFDM', en: 'AFDM' },
        { zh: 'MIMO', en: 'MIMO' },
      ],
    },
    {
      id: 'code',
      index: '02',
      title: { zh: '科研编程', en: 'Scientific Computing' },
      captionEn: 'SCIENTIFIC COMPUTING',
      description: {
        zh: '面向科研与学习的编程语言及实践工具',
        en: 'Programming languages and tools for research and learning',
      },
      tags: [
        { zh: 'MATLAB', en: 'MATLAB' },
        { zh: 'Python', en: 'Python' },
      ],
    },
    {
      id: 'ai',
      index: '03',
      title: { zh: 'AI 工具与技术', en: 'AI Tools & Tech' },
      captionEn: 'AI & TECHNOLOGY',
      description: {
        zh: '持续关注 AI 工具与技术演进，探索高效工作方式',
        en: 'Exploring AI tools, technologies, and practical workflows',
      },
      tags: [
        { zh: 'AI 工具', en: 'AI Tools' },
        { zh: '技术探索', en: 'Tech Exploration' },
      ],
    },
  ],
  contacts: [
    {
      id: 'github',
      icon: 'github',
      label: { zh: 'GitHub', en: 'GitHub' },
      ariaLabel: { zh: '访问 MID 的 GitHub 主页', en: 'Visit MID on GitHub' },
      href: 'https://github.com/zhongtianliu7',
      external: true,
    },
    {
      id: 'email',
      icon: 'email',
      label: { zh: 'zhongtianliu7@gmail.com', en: 'zhongtianliu7@gmail.com' },
      ariaLabel: {
        zh: '发送邮件至 zhongtianliu7@gmail.com',
        en: 'Send an email to zhongtianliu7@gmail.com',
      },
      href: 'mailto:zhongtianliu7@gmail.com',
      external: false,
    },
  ],
};
