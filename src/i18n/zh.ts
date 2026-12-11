import type { SiteDictionary } from './types';

export const zh: SiteDictionary = {
  htmlLang: 'zh-CN',
  skipToContent: '跳至主要内容',
  brandHomeAria: 'MID 首页',
  navAria: '页面导航',
  pageNavAria: '页面跳转',
  traitsAria: '个人特点',
  portalAria: '页面快捷入口',
  interestsListAria: '兴趣列表',
  nav: {
    home: '首页',
    about: '关于',
    interests: '兴趣',
    explore: '探索',
  },
  languageSwitch: {
    ariaLabel: 'Switch to English',
    title: 'Switch to English',
  },
  themeToggle: {
    toLightLabel: '浅色',
    toDarkLabel: '深色',
    toLightAria: '切换到浅色模式',
    toDarkAria: '切换到深色模式',
  },
  meta: {
    home: {
      title: 'MID — 学习、探索与生活的个人空间',
      description: 'MID 的个人网站：关注技术与 AI 探索，保持自律，也热爱运动与生活。',
    },
    about: {
      title: '关于我 — MID',
      description: '关于 MID：聚焦电子信息与信号处理相关的学习与科研，关注前沿技术与 AI 工具，自律且热爱运动。',
    },
    interests: {
      title: '兴趣爱好 — MID',
      description: 'MID 的兴趣爱好：足球、台球、羽毛球、健身、书法与旅游。',
    },
    explore: {
      title: '当前探索 — MID',
      description: 'MID 的当前研究、学习与技术探索方向：ISAC、AFDM、MIMO、MATLAB/Python 科研编程与 AI 工具探索。',
    },
  },
  home: {
    eyebrow: 'WELCOME · 个人空间',
    title: '欢迎来到我的个人空间',
    lead: '关注技术与 AI 探索，保持自律，也热爱运动与生活。',
    canvasHint: '点击下方任意板块，直接跳转对应页面',
    portals: [
      {
        page: 'about',
        index: '01 / ABOUT',
        title: '关于我',
        description: '个人简介、特点与关注方向',
      },
      {
        page: 'interests',
        index: '02 / INTERESTS',
        title: '兴趣爱好',
        description: '足球、台球、羽毛球、健身、书法与旅游',
      },
      {
        page: 'explore',
        index: '03 / EXPLORATION',
        title: '当前探索',
        description: 'ISAC · AFDM · MIMO、科研编程与 AI 探索',
      },
    ],
  },
  about: {
    kicker: '01 · 关于我',
    captionEn: 'PROFILE / MID',
    titleLine1: '学习，运动，',
    titleLine2: '与生活',
    leadCopy: '目前聚焦电子信息与信号处理相关的学习与科研，同时也持续关注前沿技术与 AI 工具的探索。',
    secondaryCopy:
      '自律、热爱运动，是我的个人特点。足球、台球、羽毛球和健身是我的运动兴趣；书法与旅游，也是我享受的生活领域。',
    prevLabel: '返回首页',
    nextLabel: '下一页：兴趣爱好',
  },
  interests: {
    kicker: '02 · 兴趣爱好',
    captionEn: 'BEYOND TECHNOLOGY',
    title: '兴趣，不止一面',
    subtitle: '运动带来节律与活力，人文与行走拓展生活的广度。',
    prevLabel: '上一页：关于我',
    nextLabel: '下一页：当前探索',
  },
  explore: {
    kicker: '03 · 当前探索',
    captionEn: 'RESEARCH & TECH',
    title: '保持探索',
    subtitle: '目前研究、学习与持续关注的技术方向。',
    prevLabel: '上一页：兴趣爱好',
    nextLabel: '返回首页',
  },
  footer: {
    tagline: '学习、探索与生活的个人空间。',
  },
};
