# MID — 个人网站（V1.0）

**MID** 是一个面向长期维护与成长演进的综合型个人数字空间，采用 **方案 B「频域」（Frequency）** 视觉体系：冷静现代科技感、克制精微动效、4 页轻量化超链接一屏结构、中英文双语独立静态路由与无闪烁深浅色主题。

---

## 核心特性

- **视觉优先，内容真实精简**：原创动感倾斜 `MID.` 品牌字标、首页多层建筑蓝图科技主视觉（融入足球、羽毛球、台球细线几何元素），并在「关于 / 兴趣 / 探索」三页复用高还原度缩小版徽章（`NODE · 01 / 02 / 03`）。
- **4 页超链接清爽一屏结构**：桌面端（`1440×900`）与笔记本（`1280×800`）全站 8 个中英文路由均精准一屏无滚动；平板与手机端自适应重构，零横向溢出。
- **中英文双语独立路由**：默认中文（`/`、`/about/`、`/interests/`、`/explore/`），英文独立静态路径（`/en/`、`/en/about/`、`/en/interests/`、`/en/explore/`），顶部 `[ 中 | EN ]` 精准对应当前页互切，不按浏览器语言强制跳转。
- **无闪烁深浅色主题**：首次访问自动跟随系统外观（`prefers-color-scheme`），手动切换后持久化记忆（`localStorage`），支持硬件同步 View Transitions 平滑淡变。
- **克制「频域」科技动效**：首次打开或刷新呈现约 `0.85s` 信号校准开屏动画（站内切页自动跳过不打断），主视觉脉冲波形自动描边与四页阶梯入场；纯 CSS 实现，完整尊重 `prefers-reduced-motion`。
- **极致轻量与可维护**：Astro 7 纯静态输出、零前端框架客户端运行时、自托管 `Sora` + `Manrope` WOFF2 字体预加载；个人信息、配色 Token、双语文案与路由全部集中管理。

---

## 技术栈

- **框架**：Astro 7（`output: 'static'` 纯静态构建）
- **语言**：TypeScript 6（严格模式 + `@astrojs/check`）
- **样式**：原生 CSS + CSS Custom Properties（Design Tokens）
- **字体**：本地自托管 `Sora` & `Manrope`（OFL 许可）+ 系统现代可变中文黑体栈
- **包管理与运行环境**：Node.js LTS（`>= 22.23.4`）+ `pnpm`（`12.29.0`）
- **部署**：GitHub Pages + GitHub Actions（自动适配 `<用户名>.github.io` 主站、子路径仓库与独立域名）

---

## 项目目录结构

```text
.
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages 自动构建与部署工作流
├── public/
│   ├── .nojekyll               # 禁用 GitHub Pages 默认 Jekyll 处理，保障 _astro/ 资源访问
│   ├── favicon.svg             # 方案 B 定制动感 M. 矢量网站图标
│   ├── robots.txt              # 基础搜索引擎抓取规则
│   └── images/                 # 预留未来静态图片目录
├── src/
│   ├── assets/fonts/           # 自托管 Sora / Manrope WOFF2 字体与 OFL 许可
│   ├── components/             # 品牌、导航、页脚、主视觉、缩小徽章、图标与四页共享视图组件
│   ├── data/
│   │   ├── profile.ts          # 【常用】集中管理的公开个人信息（特点、方向、兴趣、探索、联系方式）
│   │   └── site.ts             # 网站基础配置、导航顺序、主题色与 BASE_PATH 路径工具
│   ├── i18n/
│   │   ├── types.ts            # 双语字典严格类型定义
│   │   ├── zh.ts               # 【常用】中文页面文案（默认）
│   │   ├── en.ts               # 【常用】英文页面文案
│   │   └── index.ts            # 字典读取入口
│   ├── layouts/
│   │   └── BaseLayout.astro    # 公共页面壳、SEO/canonical/hreflang、字体预加载、开屏与主题脚本
│   ├── pages/
│   │   ├── index.astro         # 中文首页（/）
│   │   ├── about.astro         # 中文关于我（/about/）
│   │   ├── interests.astro     # 中文兴趣爱好（/interests/）
│   │   ├── explore.astro       # 中文当前探索（/explore/）
│   │   └── en/                 # 英文独立静态路由（/en/、/en/about/、/en/interests/、/en/explore/）
│   └── styles/
│       ├── fonts.css           # 本地字体 @font-face 声明
│       ├── tokens.css          # 【常用】浅/深色配色、字体、圆角与动效 Token
│       └── global.css          # 全局样式、动效与响应式布局
├── astro.config.mjs            # Astro 静态构建配置（支持 SITE_URL / BASE_PATH 环境变量）
├── package.json                # 项目依赖与开发/检查/构建脚本
├── tsconfig.json               # TypeScript 严格模式配置
├── MAINTENANCE.md              # 详细维护、改内容、改样式、扩展博客、备份与绑定域名指南
├── AGENTS.md                   # AI 编程助手协作与开发规范
├── PROGRESS.md                 # 六阶段开发进度与变更日志
└── PROJECT_REQUIREMENTS.md     # V1.0 原始需求与规范完整存档
```

---

## 本地开发与构建命令

在项目根目录打开 PowerShell 或终端执行：

```powershell
# 1. 安装依赖（首次克隆或换电脑时执行）
pnpm install

# 2. 启动本地热更新开发服务器（默认 http://localhost:4321/）
pnpm dev

# 3. 执行 TypeScript 与 Astro 模板严格类型检查
pnpm run check

# 4. 生产环境静态构建（产物输出至 dist/）
pnpm build

# 5. 本地预览 dist/ 静态生产产物
pnpm preview -- --host 127.0.0.1 --port 4321
```

---

## 部署到 GitHub Pages（`<用户名>.github.io` 主站）

项目已内置完整的 GitHub Actions 自动部署工作流 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)，会自动通过 `actions/configure-pages` 识别仓库网址与路径（同时兼容 `<用户名>.github.io` 主站、子路径仓库与未来独立域名）。

### 首次上线 4 步流程

1. **在 GitHub 新建主站仓库**：
   - 登录 GitHub，新建一个公开（Public）仓库，仓库名固定设为 **`<你的GitHub用户名>.github.io`**（例如 `zhongtianliu7.github.io`），**不要勾选**自动创建 README 或 `.gitignore`（保持空仓库）。
2. **开启 GitHub Pages（选择 GitHub Actions 源）**：
   - 进入新建仓库的 **Settings → Pages → Build and deployment → Source**，将发布源切换为 **`GitHub Actions`**。
3. **关联远程仓库并推送本地代码**：
   ```powershell
   git remote add origin https://github.com/<你的GitHub用户名>/<你的GitHub用户名>.github.io.git
   git push -u origin main
   ```
4. **等待自动构建上线**：
   - 推送后打开仓库的 **Actions** 标签页，等待 `Deploy MID Personal Website to GitHub Pages` 工作流跑绿（通常约 30–60 秒），即可通过 `https://<你的GitHub用户名>.github.io/` 访问正式网站。
   - 以后每次在本地修改并 `git push` 到 `main` 分支，网站都会自动重新检查、构建并上线。

---

## 相关文档

- **[MAINTENANCE.md](MAINTENANCE.md)**：修改个人信息、更新配色样式、未来新增博客/作品页、备份恢复与绑定独立域名的手把手说明。
- **[AGENTS.md](AGENTS.md)**：面向未来 AI 编程助手（Antigravity / Codex 等）的视觉定稿规范、架构约束与内容真实性红线。
- **[PROGRESS.md](PROGRESS.md)**：完整的六阶段交付进度与迭代日志。
- **[PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md)**：V1.0 原始需求文档存档。
