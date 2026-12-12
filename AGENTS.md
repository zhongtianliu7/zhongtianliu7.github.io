# AGENTS.md — MID 个人网站项目 AI 协作与开发规范

本文档面向所有参与 **MID 个人网站** 开发与维护的 AI 编程助手（包括 Antigravity、Codex 及其他自动化代理）。在修改任何代码或推进任务前，必须完整阅读本文件、`PROJECT_REQUIREMENTS.md` 与 `PROGRESS.md`。

---

## 1. 网站定位

- **名称**：MID（综合型长期个人数字空间，非纯学术个人主页）。
- **核心原则**：**视觉效果优先，内容数量其次；保持功能精简，保证长期可扩展。**
- **成长性**：虽然站主当前为电子信息工程专业硕士研究生，但网站不应围绕单一学术身份做永久性视觉绑定，需能够自然承接未来个人展示、成长记录、知识积累、经验分享、项目作品与生活兴趣等内容演进。
- **V1.0 页面形态**（阶段二依用户反馈调整）：轻量化多页超链接结构（首页 / 关于我 / 兴趣爱好 / 当前探索），每页一屏清爽呈现、避免长页面上下滚动，点击任意模块即可直接跳转至对应独立页面。
- **参考思路**：参考 `https://zzywantbegreat.github.io/` 的静态化建站、统一布局与长期维护思路，但**禁止**复制其布局、文案或学术模板视觉风格。

---

## 2. 已确定的视觉风格

> **当前状态（2026-12-11 已由用户最终确认）**：正式定稿采用 **方案 B「频域」（Frequency）** —— 冷静现代科技感 + 信号秩序感 + 轻量化 4 页超链接一屏呈现结构。未经用户明确要求，**禁止**擅自更改整体视觉方向、色彩体系或页面结构。

### 正式视觉设计规范（方案 B · 频域）

| 维度 | 深色模式（Dark） | 浅色模式（Light） |
| --- | --- | --- |
| **背景色 `--bg`** | `#0B1117` | `#F4F8FB` |
| **卡片/容器面 `--surface` / `--surface-elevated`** | `#111B24` / `#162431` | `#EAF1F6` / `#FFFFFF` |
| **主文字 `--text`** | `#EEF4F9` | `#10202D` |
| **次要文字 `--muted` / `--faint`** | `#9EB3C6` / `#869FB4` | `#465D6F` / `#566E82` |
| **品牌主色 `--brand`** | `#B9E2F7` | `#133B59` |
| **强调色 `--accent`** | `#6BC4F0` | `#1369AD` |
| **线条边框 `--line` / `--line-soft`** | `#273A4A` / `#1B2B38` | `#C4D4E0` / `#D9E4EC` |

- **字体方案**：展示与标题采用本地自托管 `Sora`（`src/assets/fonts/sora-latin.woff2`），正文与 UI 采用本地自托管 `Manrope`（`src/assets/fonts/manrope-latin.woff2`），编号与微标签采用等宽 `Cascadia Mono`，中文优先系统可变黑体栈（`"PingFang SC", "Noto Sans SC", "Source Han Sans SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif`）。
- **品牌视觉**：左上角与页脚采用单一动感倾斜艺术字矢量 `MID.` 标识（`BrandMark.astro`）；首页中央为五层架构式科技画布主视觉（`HeroArtwork.astro`）；网站图标为 `public/favicon.svg`（深蓝圆角矩形 + 动感倾斜 `M.` 标志）。
- **文案与标题偏好**：全站 4 页主标题末尾**不加句号**；首页与「关于我」页均弱化学生身份标签，采用长期通用的个人空间与专注方向表达。
- **完整 Token 定义**：集中维护于 `src/styles/tokens.css`。

---

## 3. 技术架构

### 3.1 正式网站技术栈（已于阶段三落地）

- **前端框架**：Astro 7（`output: 'static'` 纯静态输出，零前端框架客户端运行时）
- **语言与类型**：TypeScript 6（`astro/tsconfigs/strict` 严格模式，配合 `@astrojs/check` 类型校验）
- **样式方案**：原生 CSS + CSS 自定义属性（`src/styles/tokens.css`、`src/styles/fonts.css`、`src/styles/global.css`），不使用臃肿 UI 库或动画框架
- **交互脚本**：极少量原生内联 JavaScript（仅用于首屏无闪烁主题初始化与深浅色切换持久化）
- **运行环境与包管理器**：Node.js LTS（v26.15.0）+ pnpm（12.29.0）
- **国际化策略**：中文默认（`/`、`/about/`、`/interests/`、`/explore/`），英文独立静态路由（`/en/`、`/en/about/`、`/en/interests/`、`/en/explore/`），不按浏览器语言自动跳转，全站共用同一套布局、视图组件与数据模型
- **主题策略**：支持浅色与深色模式；首次跟随系统（`prefers-color-scheme`），手动切换后写入 `localStorage`（`mid-site-theme`）持久化记忆，首屏 `<head>` 同步初始化消除主题闪烁，切换采用 View Transitions 硬件同步淡变（自动降级为 `220ms` 同步色值过渡）并尊重 `prefers-reduced-motion`
- **路径与部署兼容**：所有内部链接与资源均通过 `withBase()` 与 Vite 静态资源处理自动适配 `BASE_PATH`，天然兼容 GitHub Pages 用户站点、子路径仓库部署及独立域名绑定
- **未来扩展**：待有真实文章或作品后，再按需引入 Astro Markdown / Content Collections

---

## 4. 项目目录结构

```text
.
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages 自动构建与部署工作流（自动适配主站/子路径/独立域名）
├── AGENTS.md                   # AI 编程助手协作与开发规范（本文件）
├── MAINTENANCE.md              # 网站日常维护、样式修改、博客扩展、备份与独立域名绑定说明
├── PROGRESS.md                 # 当前阶段、已完成事项、待确认决策与下一步计划
├── PROJECT_REQUIREMENTS.md     # 完整原始 V1.0 需求与规范提示词存档
├── README.md                   # 项目总览、本地开发与 GitHub Pages 上线说明
├── astro.config.mjs            # Astro 静态构建配置（支持 SITE_URL / BASE_PATH）
├── package.json                # 正式站依赖（Node >= 22.23.4 / pnpm@12.29.0）与脚本
├── pnpm-lock.yaml              # pnpm 锁文件
├── tsconfig.json               # TypeScript 严格配置
├── .gitignore                  # Git 忽略规则（dist / .astro / node_modules 等）
├── public/
│   ├── .nojekyll               # 禁用 GitHub Pages 默认 Jekyll 处理，保障 _astro/ 资源访问
│   ├── favicon.svg             # 方案 B 定制动感 M. 矢量图标
│   ├── robots.txt              # 基础搜索引擎抓取规则
│   └── images/                 # 预留未来图片静态资源目录
├── src/
│   ├── assets/fonts/           # 本地自托管 Sora & Manrope WOFF2 字体及 OFL 许可
│   ├── components/             # BrandMark / BrandEmblem / SiteHeader / SiteFooter / HeroArtwork /
│   │                           # PortalGrid / InterestIcon / ExploreSymbol / PageJumpBar /
│   │                           # HomeView / AboutView / InterestsView / ExploreView
│   ├── data/
│   │   ├── profile.ts          # 集中管理的公开个人信息（特点、方向、兴趣、探索、未来联系方式）
│   │   └── site.ts             # 网站配置、导航顺序、主题色与 BASE_URL 路径工具
│   ├── i18n/
│   │   ├── types.ts            # 双语字典与路由严格类型定义
│   │   ├── zh.ts               # 中文文案（默认）
│   │   ├── en.ts               # 英文文案
│   │   └── index.ts            # 字典读取入口
│   ├── layouts/
│   │   └── BaseLayout.astro    # 公共页面壳、SEO/hreflang、无闪烁主题初始化与切换脚本
│   ├── pages/
│   │   ├── 404.astro           # 方案 B 风格定制 404 页面（生成 dist/404.html，自动适配 /en/ 路径）
│   │   ├── index.astro         # 中文首页（/）
│   │   ├── about.astro         # 中文关于我（/about/）
│   │   ├── interests.astro     # 中文兴趣爱好（/interests/）
│   │   ├── explore.astro       # 中文当前探索（/explore/）
│   │   └── en/
│   │       ├── index.astro     # 英文首页（/en/）
│   │       ├── about.astro     # 英文关于我（/en/about/）
│   │       ├── interests.astro # 英文兴趣爱好（/en/interests/）
│   │       └── explore.astro   # 英文当前探索（/en/explore/）
│   └── styles/
│       ├── fonts.css           # 本地 WOFF2 @font-face 声明
│       ├── tokens.css          # 浅/深色配色、字体、圆角与动效 Token
│       └── global.css          # 全局基础样式、页面布局与响应式样式
```

---

## 5. 设计规范

- **整体审美**：融合极简高级感、现代科技感、个人品牌辨识度、运动活力与生活气息；拒绝通用模板感，避免机械化等大卡片堆砌。
- **字体排版**：
  - 中文优先系统现代可变黑体栈：`"PingFang SC", "Noto Sans SC", "Source Han Sans SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif`（Windows 11 本机已内置可变 `Noto Sans SC`，无需默认下载整套中文字体包）。
  - 英文仅保留最终选定方案对应的 1–2 套轻量化自托管开源 WOFF2 字体（如 `Sora` + `Manrope`，合计 < 50KB）并保留开源许可证（OFL）。
  - 正文字号：桌面端约 `17–18px`，引导语 `21–22px`，手机端 `16.5–17px`；中文行高约 `1.78–1.9`；导航与常用辅助文字不低于 `13–16px`，保证清晰大气。
  - 注意 Windows 系统下中文黑体字重渲染表现（避免滥用 `font-synthesis: none` 导致中文标题失重）。
- **品牌与图标**：
  - 使用原创 `MID` 矢量字标与提炼后的简洁 `Favicon`（需验证 `16px / 32px` 辨识度）。
  - 全站图标采用统一线宽、统一风格的简洁线性 SVG。
- **对比度与无障碍**：
  - 浅色与深色模式分别调校色彩层级，正文与次要文字对比度需满足 WCAG AA（≥ 4.5:1）。
  - 提供语义化地标、键盘可见焦点（`:focus-visible`）、跳转主内容链接（skip-link）以及中英文同步的 `aria-label` 与页面标题。
- **动画红线**：
  - 仅使用克制、服务于体验的微交互（约 `180–240ms` 颜色/轻微位移过渡、首屏柔和入场、导航滚动状态反馈）。
  - 必须尊重 `prefers-reduced-motion: reduce`，正文默认可读不依赖动画触发。
  - **禁止**：过度渐变、大量霓虹光效、过度玻璃拟态、夸张粒子特效、复杂 3D 场景、无意义持续循环动画。
- **响应式原则**：
  - 适配桌面（1440px+）、笔记本（1024–1280px）、平板（768px）与手机（320–390px），零横向溢出。
  - 手机端须针对阅读顺序重构（文字优先、图形随后），并单独核验英文切换后的换行与按钮宽度。

---

## 6. 代码与工程规范

- **轻量化与模块化**：不提前引入 React、重型 UI 库、数据库或复杂状态管理；个人信息、配色 Token、字体样式、导航结构、双语文案必须集中管理。
- **严禁重复造轮子与破坏性操作**：
  - 不得重新初始化项目或擅自更换已确认的技术栈。
  - 不得删除或覆盖已有阶段成果与无关文件。
  - 仅保留选定视觉方案进入正式站（阶段三清理或归档临时原型前须先说明并保留文档记录）。
- **跨环境可复现性**：脚本中**禁止**硬编码特定 AI 工具私有运行时路径（如特定版本 `WindowsApps` 路径）或未声明的本机绝对路径。
- **无无效交互**：所有链接、锚点、按钮必须具备真实可用功能，不得保留死链或假入口。
- **测试诚实性**：不得编造构建、类型检查或浏览器测试结果；每次变更后按实际运行结果如实记录。

---

## 7. 内容真实性与隐私保护要求

### 7.1 已确认可公开的真实个人信息

- **公开名称**：MID
- **真实背景（站内文案需弱化学生身份）**：站主真实背景为电子信息工程专业硕士研究生，但**依 2026-12-11 用户明确意见，首页与「关于我」页均不再直接突出「硕士研究生」学生身份标签**，改以「聚焦电子信息与信号处理相关的学习与科研、关注前沿技术与 AI 工具」等长期通用表达呈现；且全站各页主标题末尾**不加句号**。
- **个人特点**：自律、热爱运动
- **兴趣爱好**：足球（Football）、台球（Billiards）、羽毛球（Badminton）、书法（Calligraphy）、旅游（Travel）、健身（Fitness）
- **当前研究与学习方向**：雷达通信一体化（ISAC）、AFDM、MIMO、雷达与无线通信信号处理、MATLAB 与 Python 科研编程、AI 工具与技术探索
- **网站定位说明（非座右铭）**：如“学习、探索与生活的个人空间”
- **已确认公开联系方式（仅展示于全站页脚）**：GitHub（`https://github.com/zhongtianliu7`）、邮箱（`zhongtianliu7@gmail.com`）

### 7.2 绝对红线（严格禁止）

- **禁止编造**：不得编造学校与教育经历、学术论文/成果、获奖记录、职业经历、旅行/运动/阅读记录、联系方式或社交账号。
- **禁止冒用头像**：暂未提供个人头像时使用原创 `MID` 品牌图形，不得使用他人照片或 AI 仿真人像冒充。
- **禁止越界表述**：不得将暂定网站说明包装为站主的正式个人座右铭，不得增加未经确认的人生规划或性格描述。
- **缺失信息处理**：未提供的栏目、联系方式与社交图标一律**直接隐藏**，不得在正式页面展示大量“待填写 / Coming Soon”占位符。
- **隐私与安全**：不得公开私人文件或未公开科研资料；不得在仓库中写入任何 API Key、Token、密码等敏感信息；未经用户明确授权不得自动创建公开仓库、推送代码或上线发布。

---

## 8. 后续功能扩展原则

- **V1.0 明确不开发**：博客系统、全站搜索、论文/科研成果/项目管理系统、书法/运动/旅行独立子页与相册地图、阅读/影音收藏、成长时间轴、年度总结、动态流、评论/留言、登录注册、后台、数据库、访问统计。
- **按需渐进扩展**：仅在用户拥有真实内容并明确提出需求时，通过新增 Astro 页面、复用共享组件/布局/Design Tokens 或按需启用 Markdown / Content Collections 实现。
- **不预建空壳**：不为未来可能的功能预留空页面、置灰导航或复杂抽象层。

---

## 9. 协作工作流与不可违反的铁律

1. **严格遵守六阶段流程**：
   - 阶段一：需求分析与设计规划（已完成并确认）
   - 阶段二：视觉原型设计（已完成并确认，定稿方案 B「频域」）
   - 阶段三：正式网站开发（已完成并确认）
   - 阶段四：视觉优化与细节打磨（已完成并确认）
   - 阶段五：测试与工程优化（已完成并确认）
   - 阶段六：部署准备与项目交付（已完成交付准备，待用户确认与按需上线）
2. **逐阶段停止与确认**：每阶段完成后**必须立即停止**，按照标准格式（当前阶段 / 已完成的工作 / 当前效果 / 需要确认的问题 / 下一阶段计划）汇报，并以「是否确认当前阶段的成果，并进入下一阶段？」结尾。未收到明确同意不得跨阶段施工。
3. **修改意见 ≠ 放行下一阶段**：若用户对当前阶段提出修改意见，必须先在当前阶段完成修订并再次提交确认。
4. **不推断历史决策**：任何无法通过项目文件或已有文档确认的历史设计决策，必须直接向用户询问，不得自行假设。
5. **严禁擅自改动系统环境或产生费用**：未经明确同意，不得擅自安装系统级软件、修改系统安全配置或执行任何付费操作。
6. **文档同步更新**：每次完成开发任务、阶段推进或收到用户重要修改意见后，必须及时更新 `PROGRESS.md`，并在规则/设计定稿变化时同步更新 `AGENTS.md`。

---

## 10. 本地开发与构建命令

### 正式网站开发与构建（Astro + TypeScript + pnpm）

```powershell
# 启动本地开发服务器（热更新，默认 http://localhost:4321/）
pnpm dev

# TypeScript 与 Astro 模板严格类型检查
pnpm run check

# 静态站点生产构建（输出至 dist/）
pnpm build

# 预览 dist/ 静态构建产物（默认 http://localhost:4321/）
pnpm preview -- --host 127.0.0.1 --port 4321
```

- 正式网站本地预览地址：
  - 中文版：`http://127.0.0.1:4321/`、`/about/`、`/interests/`、`/explore/`
  - 英文版：`http://127.0.0.1:4321/en/`、`/en/about/`、`/en/interests/`、`/en/explore/`
