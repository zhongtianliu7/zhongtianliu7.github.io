# MID 个人网站维护与长期扩展说明（MAINTENANCE.md）

本文档用于指导你在未来长期自主维护和渐进扩展 **MID** 个人网站，涵盖内容修改、样式微调、新增页面与博客、项目备份恢复以及独立域名绑定。

---

## 1. 如何修改个人信息与文案

项目采用**数据与页面分离**的集中管理方式，日常改内容通常只需要改以下 2–3 个文件，**不需要**改动组件 HTML 结构：

### 1.1 修改特点、关注方向、兴趣爱好、当前探索或新增联系方式

打开 `src/data/profile.ts`：

- **`traits`**：首页与「关于我」页展示的个人特点标签（当前为「自律」「热爱运动」）。
- **`aboutFacts`**：「关于我」页底部的三张核心信息卡片（`FOCUS / 方向`、`TRAITS / 特点`、`SPACE / 定位`）。
- **`interests`**：兴趣爱好卡片列表。每项包含 `id`（图标标识）、`category`、`title`（中英文）与 `subtitleEn`。
  - 如新增兴趣项并需要新图标，在 `src/i18n/types.ts` 的 `InterestIconId` 中追加 ID，并在 `src/components/InterestIcon.astro` 中补充对应的线性 SVG（保持 `viewBox="0 0 28 28"`、统一 `1.65` 线宽）。
- **`explorations`**：「当前探索」页的条目列表，包含编号 `index`、标题、英文副标 `captionEn`、中英文简介及标签数组 `tags`。
- **`contacts`**（**未来新增联系方式 / 社交平台**）：
  - 当前默认为空数组 `contacts: []`，页脚会自动隐藏该区域不留空占位。
  - 未来当你准备公开 GitHub、邮箱或其他社交主页时，只需在 `contacts` 中按如下格式添加，中英文页脚便会自动优雅显示：

```ts
contacts: [
  {
    id: 'github',
    label: { zh: 'GitHub', en: 'GitHub' },
    href: 'https://github.com/你的用户名',
  },
  {
    id: 'email',
    label: { zh: '邮箱', en: 'Email' },
    href: 'mailto:your-public-email@example.com',
  },
],
```

### 1.2 修改页面标题、介绍段落与 SEO 描述

- 中文文案集中维护在 `src/i18n/zh.ts`。
- 英文文案集中维护在 `src/i18n/en.ts`。
- 两个文件共用 `src/i18n/types.ts` 的严格类型定义——只要有一侧漏写字段，运行 `pnpm run check` 就会立即给出精准报错提醒。

### 1.3 修改站点名称或版权年份

打开 `src/data/site.ts` 修改 `siteConfig.copyrightYear` 或 `brandName`。

> **改完后建议验证**：每次修改内容后运行 `pnpm run check` 和 `pnpm build`（或在 `pnpm dev` 中实时预览），确认中英文排版正常再提交推送。

---

## 2. 如何更新网站样式与视觉规范

全站视觉变量与样式规则高度集中，无需在几十个文件中翻找色值：

### 2.1 调整配色（浅色 / 深色模式）

打开 `src/styles/tokens.css`：

- `:root { ... }` 区块控制**深色模式**全部颜色（`--bg`、`--surface`、`--text`、`--muted`、`--brand`、`--accent`、`--line` 及主视觉线稿色值）。
- `:root[data-theme="light"] { ... }` 区块控制**浅色模式**全部颜色。
- 如调整了页面背景色 `--bg`，请同步更新 `src/data/site.ts` 中的 `themeColors.dark` / `themeColors.light`，以保持移动端浏览器状态栏颜色一致。

### 2.2 调整字体、圆角与动效速度

同样在 `src/styles/tokens.css` 中修改：

- 字体栈：`--font-display`（标题展示）、`--font-sans`（正文与 UI）、`--font-mono`（编号与微标签）。
- 几何圆角：`--radius-sm` / `--radius-md` / `--radius-lg` / `--radius-xl`。
- 动效时长：`--duration-fast` / `--duration-base` / `--duration-theme`。

### 2.3 调整布局、响应式与动效细节

打开 `src/styles/global.css`：

- 文件顶部为动效体系（开屏校准 `.boot-curtain`、各页阶梯入场与波形描边）。若未来希望关闭开屏动画，只需移除 `src/layouts/BaseLayout.astro` 中的 `boot-curtain` 区块与 `data-boot` 判断即可，其余页面完全不受影响。
- 文件后半段依次按断点分组：紧凑笔记本高度校准（`max-height: 840px`）、窄桌面（`max-width: 1080px`）、平板（`max-width: 820px`）、宽手机（`max-width: 680px`）、小屏手机（`max-width: 520px`）以及无障碍减弱动态效果（`prefers-reduced-motion: reduce`）。

---

## 3. 未来如何新增页面与博客系统

本项目在架构上原生支持渐进扩展，**完全不需要推倒重写**。

### 3.1 新增常规独立页面（如「作品 / 项目」「书单」「书法」）

假设未来要新增「作品（Projects）」页面：

1. **注册路由与导航**：
   - 在 `src/i18n/types.ts` 的 `PageKey` 中追加 `'projects'`；
   - 在 `src/data/site.ts` 的 `PAGE_SLUGS` 中追加 `projects: 'projects/'`，并在 `NAV_ORDER` 中加入 `'projects'`；
   - 在 `src/i18n/zh.ts` 与 `src/i18n/en.ts` 中补充导航词、SEO 标题描述及页面文案。
2. **编写共享双语视图组件**：
   - 在 `src/components/` 新建 `ProjectsView.astro`，直接包裹 `<BaseLayout locale={locale} page="projects">`，即可自动复用全站导航栏、页脚、深浅色切换、双语切换、SEO 与整套设计体系；如需要呼应页面视觉，可直接嵌入 `<BrandEmblem idPrefix="projects" labelLeft="MID // PROJECTS" labelRight="NODE · 04" />`。
3. **添加中英文页面入口**：
   - 新建 `src/pages/projects.astro`（传入 `locale="zh"`）与 `src/pages/en/projects.astro`（传入 `locale="en"`）。
4. **存放图片资源**：
   - 将作品配图或摄影图放入 `public/images/<模块名>/` 或 `src/assets/images/`（搭配 Astro `<Image />` 自动优化）。

### 3.2 未来扩展 Markdown 博客系统

当你准备开始写文章时，可直接启用 Astro 原生内置的 **Content Collections**（无需安装数据库或后端）：

1. 创建 `src/content/blog/` 目录（可按 `zh/` 与 `en/` 分子目录存放 `.md` 文章），并在 `src/content.config.ts` 中使用 Astro 的 `defineCollection` + `glob` loader 定义文章 Frontmatter 字段（标题、日期、摘要、标签、语言、草稿状态）。
2. 新建列表页（`src/pages/blog/index.astro` 与 `src/pages/en/blog/index.astro`）与动态详情页（`src/pages/blog/[...slug].astro` 与 `src/pages/en/blog/[...slug].astro`），全部包裹在现有的 `<BaseLayout>` 中。
3. 在 `global.css` 或独立样式中为文章正文 `.prose` 复用同一套 `--text`、`--muted`、`--line`、`--font-sans` Token，即可让博客与主站浑然一体。

> **小提示**：未来需要扩展时，只需开启新的 AI 会话（如 Antigravity 或 Codex）并让助手先阅读根目录的 `AGENTS.md`，它就能自动遵循全站设计规范与代码风格无缝增量开发。

---

## 4. 如何备份与恢复项目

### 4.1 推荐的日常备份方式（双重保险）

1. **Git 远程仓库备份（最推荐）**：
   - 每次修改后在本地执行：
     ```powershell
     git add -A
     git commit -m "说明本次修改内容"
     git push
     ```
   - GitHub 仓库会自动完整保存所有历史版本，包括早期的阶段二原型基线提交（`8ee4fcb`）。
2. **本地离线归档备份**：
   - 若需手动拷贝到 U 盘或网盘，直接打包项目文件夹即可；**可安全跳过** `node_modules/`、`dist/`、`.astro/`（这 3 个目录均可随时重新生成，不备份可省去数百 MB 空间）。
   - 或用 Git 一键导出纯净源码压缩包：
     ```powershell
     git archive --format=zip --output=mid-site-backup.zip HEAD
     ```

### 4.2 换新电脑或重装系统后的恢复步骤

1. 在新电脑安装 **Git**、**Node.js LTS（`>= 22.23.4`）** 与 **pnpm**（`npm install -g pnpm`）。
2. 拉取代码（或解压离线备份）：
   ```powershell
   git clone https://github.com/<你的GitHub用户名>/<你的GitHub用户名>.github.io.git
   cd <你的GitHub用户名>.github.io
   ```
3. 恢复依赖并验证构建：
   ```powershell
   pnpm install --frozen-lockfile
   pnpm run check
   pnpm build
   ```
4. 运行 `pnpm dev` 即可恢复完整的本地开发与预览环境。

### 4.3 如需找回早期阶段二视觉原型

阶段二的 A/B/C 三套临时视觉原型虽已从正式工作区清理，但仍永久保存在本地 Git 历史中，随时可用以下命令只读检出到临时目录查看：

```powershell
git show 8ee4fcb:prototypes/b/index.html
# 或将整个历史原型导出到临时文件夹
git archive 8ee4fcb prototypes | tar -x -C ./temp-prototypes-archive
```

---

## 5. 如何绑定独立域名（未来可选）

未来若你购买了个人独立域名（例如 `mid.me` 或 `example.com`），按以下 4 步即可零代码改动切换至独立域名，且 GitHub Pages 会自动免费签发 HTTPS 证书：

### 第一步：在域名服务商处添加 DNS 解析记录

- **绑定根域名（如 `example.com`）**：添加以下 4 条 GitHub Pages 官方 `A` 记录（主机记录填 `@`）：
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
  - *(可选)* 同时添加 `www` 的 `CNAME` 记录，指向 `<你的GitHub用户名>.github.io`。
- **绑定子域名（如 `www.example.com` 或 `mid.example.com`）**：添加 1 条 `CNAME` 记录，主机记录填子域名前缀，目标指向 `<你的GitHub用户名>.github.io`。

### 第二步：在 GitHub Pages 设置中绑定域名

1. 打开仓库 **Settings → Pages → Custom domain**。
2. 输入你的独立域名并点击 **Save**。
3. 等待 DNS 检查通过（通常几分钟至数小时）后，勾选下方的 **Enforce HTTPS**。

### 第三步：触发一次自动重新部署（同步 SEO 绝对链接）

1. 打开仓库 **Actions** 标签页，选择 `Deploy MID Personal Website to GitHub Pages`，点击 **Run workflow** 手动触发一次构建（或下次 `git push` 时自动触发）。
2. `actions/configure-pages` 会自动检测到新的独立域名并注入 `SITE_URL=https://<你的域名>`、`BASE_PATH=""`，全站所有页面的 `canonical`、`og:url` 与 `hreflang` 链接都会自动更新为新域名，**无需手动修改 `astro.config.mjs`**。

### 第四步（可选）：将 `CNAME` 文件归档到仓库

GitHub Actions 部署模式下 Pages 会自动保存自定义域名设置；如果你希望同时在代码仓库中明确记录该域名，也可以在 `public/CNAME` 新建纯文本文件，仅写入一行你的域名（如 `example.com`，不带 `https://`），提交推送即可。

---

## 6. 常见问题说明

- **首次打开为什么显示浅色/深色？**
  网站默认「首次跟随设备系统的浅/深色外观」，点击右上角主题按钮手动切换后会写入浏览器 `localStorage`（键名 `mid-site-theme`）长期记住；跨页与刷新均无闪烁保持你的选择。
- **在本地如何测试子路径部署效果？**
  在 PowerShell 中运行：
  ```powershell
  $env:SITE_URL="https://example.github.io"
  $env:BASE_PATH="/mid-site/"
  pnpm build
  ```
  验证完毕后记得清空这两个临时环境变量再恢复正常构建。
- **线上更新后浏览器没看到最新样式？**
  静态样式与字体均带内容哈希文件名会自动失效缓存；如 HTML 偶有短时缓存，按 `Ctrl + F5` 强制刷新即可。
