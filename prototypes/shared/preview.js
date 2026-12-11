const root = document.documentElement;
const scheme = root.dataset.scheme;
const previewParameters = new URLSearchParams(location.search);
if (previewParameters.get('embedded') === '1') root.classList.add('is-embedded');

const previewTheme = previewParameters.get('theme');
if (previewTheme === 'light' || previewTheme === 'dark') {
  root.dataset.theme = previewTheme;
}

let language = 'zh';
const urlLang = previewParameters.get('lang');
if (urlLang === 'en' || urlLang === 'zh') {
  language = urlLang;
} else {
  try {
    const savedLang = localStorage.getItem('mid-prototype-lang');
    if (savedLang === 'en' || savedLang === 'zh') language = savedLang;
  } catch {}
}

document.querySelectorAll('[data-theme-toggle]').forEach(button => {
  if (!button.querySelector('.theme-moon')) {
    button.innerHTML = '<svg class="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20.5 14A8.7 8.7 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14Z"/></svg><svg class="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>';
  }
});

function syncThemeMeta() {
  const dark = root.dataset.theme === 'dark';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    const targetColor = dark ? meta.dataset.dark : meta.dataset.light;
    if (targetColor) meta.setAttribute('content', targetColor);
  }
}

function applyLanguageContent() {
  root.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-zh][data-en]').forEach(element => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll('[data-aria-zh][data-aria-en]').forEach(element => {
    element.setAttribute('aria-label', element.dataset[language === 'zh' ? 'ariaZh' : 'ariaEn']);
  });
  document.querySelectorAll('[data-title-zh][data-title-en]').forEach(element => {
    element.setAttribute('title', element.dataset[language === 'zh' ? 'titleZh' : 'titleEn']);
  });
  const docTitle = language === 'zh' ? root.dataset.titleZh : root.dataset.titleEn;
  if (docTitle) document.title = docTitle;
}

function updateControls() {
  const dark = root.dataset.theme === 'dark';
  syncThemeMeta();
  document.querySelectorAll('[data-theme-toggle]').forEach(button => {
    const ariaText = language === 'zh'
      ? `切换到${dark ? '浅' : '深'}色模式`
      : `Switch to ${dark ? 'light' : 'dark'} theme`;
    button.setAttribute('aria-label', ariaText);
    button.setAttribute('title', ariaText);
    button.setAttribute('aria-pressed', String(dark));
    const label = button.querySelector('[data-theme-label]');
    if (label) {
      label.textContent = language === 'zh'
        ? (dark ? '浅色' : '深色')
        : (dark ? 'Light' : 'Dark');
    }
  });
  document.querySelectorAll('[data-language-toggle]').forEach(button => {
    const zhOpt = button.querySelector('[data-lang-opt="zh"]');
    const enOpt = button.querySelector('[data-lang-opt="en"]');
    if (zhOpt && enOpt) {
      zhOpt.dataset.active = String(language === 'zh');
      enOpt.dataset.active = String(language === 'en');
    } else {
      button.textContent = language === 'zh' ? 'EN' : '中';
    }
    const label = language === 'zh' ? 'Switch to English' : '切换到中文';
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
    button.setAttribute('aria-pressed', String(language === 'en'));
    if (!zhOpt) button.setAttribute('lang', language === 'zh' ? 'en' : 'zh-CN');
  });
}

let themeTimer = 0;
document.querySelectorAll('[data-theme-toggle]').forEach(button => button.addEventListener('click', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    clearTimeout(themeTimer);
    root.classList.add('is-theme-switching');
    themeTimer = setTimeout(() => root.classList.remove('is-theme-switching'), 320);
  }
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(`mid-prototype-theme-${scheme}`, root.dataset.theme); } catch {}
  updateControls();
}));

let langSwapTimer = 0;
let langSettleTimer = 0;
document.querySelectorAll('[data-language-toggle]').forEach(button => button.addEventListener('click', () => {
  language = language === 'zh' ? 'en' : 'zh';
  try { localStorage.setItem('mid-prototype-lang', language); } catch {}
  updateControls();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    applyLanguageContent();
    return;
  }
  clearTimeout(langSwapTimer);
  clearTimeout(langSettleTimer);
  root.classList.remove('is-lang-settled');
  root.classList.add('is-lang-switching');
  langSwapTimer = setTimeout(() => {
    applyLanguageContent();
    root.classList.remove('is-lang-switching');
    root.classList.add('is-lang-settled');
    langSettleTimer = setTimeout(() => root.classList.remove('is-lang-settled'), 240);
  }, 110);
}));

if (language === 'en') applyLanguageContent();
delete root.dataset.initLang;
updateControls();

const header = document.querySelector('[data-site-header]');
if (header) {
  const updateScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 30);
  addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();
}
