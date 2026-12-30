# MID

学习、探索与生活的个人空间 · Personal Space for Learning, Exploration & Life

🌐 **Live Site**：https://zhongtianliu7.github.io/（中文 `/` · English `/en/`）

---

## 概览

**MID** 是一个基于 **Astro 7 + TypeScript 6 + 原生 CSS** 构建的轻量级静态双语个人网站，采用深浅双色「频域」视觉体系，零前端框架客户端运行时，专注于简洁排版、直观交互与长期可维护性。

### 主要特性

- **轻量化多页双语结构**：首页、关于、兴趣、探索与定制 404 页面均提供中文（`/`）与英文（`/en/`）独立静态路由，顶部支持无刷新对应页切换，并启用 Astro 原生悬停/轻触预取。
- **双语健身动作图鉴（`/interests/fitness/` · `/en/interests/fitness/`）**：
  - 收录胸、背、肩、手臂、腹部、腿 6 大部位共 **48 个**力量训练动作；
  - 纯 SVG + CSS 多视角动画演示，向心阶段同步高亮主导肌群；
  - 支持双语关键词组合检索、吸顶部位筛选、本地星标常用动作（`localStorage` 记忆）、全屏进度拖动与倍速播放（支持键盘快捷键 `Space` / `K`、`←` / `→`、`1`–`4`、`M`、`Esc`）以及一键复制带视角直达链接。
- **深浅双色与精微动效**：首次访问自动跟随系统主题（`prefers-color-scheme`），手动切换持久化记忆且首屏无闪烁；完整适配 `prefers-reduced-motion`。
- **离线可用、SEO 与分享支持**：内置轻量原生 Service Worker（`sw.js`）实现访问后离线缓存与断网回落；静态生成 `sitemap.xml`（含双语 `hreflang`）、`robots.txt`、`site.webmanifest`、高清桌面图标（`apple-touch-icon` / `192` / `512`）、`1200×630` Open Graph 分享封面图与 JSON-LD 结构化数据。

---

## 技术栈

- **框架**：Astro 7（`output: 'static'` 纯静态输出）
- **语言**：TypeScript 6（`astro/tsconfigs/strict` + `@astrojs/check`）
- **样式**：原生 CSS + CSS Custom Properties
- **字体**：本地自托管 `Sora` & `Manrope` WOFF2（OFL）+ 系统现代黑体栈
- **包管理**：Node.js LTS（`>= 22.23.4`）+ `pnpm`
- **部署**：GitHub Pages + GitHub Actions

---

## 目录结构

```text
.
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages 自动校验、构建与部署工作流
├── public/
│   ├── .nojekyll               # 禁用 Jekyll 处理
│   ├── favicon.svg             # 矢量站点图标
│   ├── apple-touch-icon.png    # iOS 主屏幕图标（180×180）
│   ├── icons/                  # PWA 图标（192×192 / 512×512）
│   └── images/og-cover.png     # 社交分享封面图（1200×630）
├── src/
│   ├── assets/fonts/           # 自托管 Sora / Manrope 字体与许可
│   ├── components/             # 布局、品牌视觉、四页视图及健身图鉴组件（fitness/）
│   ├── data/
│   │   ├── profile.ts          # 公开展示信息与联系方式
│   │   ├── site.ts             # 站点配置、路由映射与路径工具
│   │   ├── fitness.ts          # 健身动作聚合入口
│   │   └── fitness/            # 按肌群拆分的动作数据模块与类型定义
│   ├── i18n/                   # 中英文词典与类型定义
│   ├── layouts/BaseLayout.astro
│   ├── pages/                  # 中英文路由、404 及 sitemap/robots/webmanifest/sw.js 端点
│   └── styles/                 # 字体、Design Tokens、全站与健身图鉴样式
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 本地开发

```bash
# 安装依赖
pnpm install

# 启动本地开发服务器（默认 http://localhost:4321/）
pnpm dev

# 类型与模板检查
pnpm run check

# 静态生产构建（输出至 dist/）
pnpm build

# 本地预览构建产物
pnpm preview -- --host 127.0.0.1 --port 4321
```

---

## 部署

推送至 `main` 分支后，GitHub Actions（[.github/workflows/deploy.yml](.github/workflows/deploy.yml)）会自动执行 `pnpm run check` 与 `pnpm build`，并将静态产物发布至 GitHub Pages。
