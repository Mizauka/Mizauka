---
title: 写作指南：用 Markdown 与 Vue 组件扩展博客
date: '2026-12-18'
category: 使用指南
tags:
  - VitePress
  - Vue 3
  - Markdown
  - 写作
description: 一份写给自己的备忘录：如何新增文章、配置 Frontmatter，以及直接在 Markdown 里嵌入 Valance UI 与自定义 Vue 组件。
---

为了以后写新文章时不用翻配置，这里留一份最简写作速查表。

## 1. 新增一篇文章

只需在 `docs/posts/` 目录下新建一个 `.md` 文件（例如 `docs/posts/2027-01-new-post.md`），顶部写上 Frontmatter 即可自动出现在首页、左侧目录、时间线归档和 `Ctrl+K` 搜索结果里：

```yaml
---
title: 文章标题
date: 2027-01-01
category: 工程随笔
featured: false
tags:
  - Vue 3
  - 随笔
description: 一句话摘要，会显示在首页卡片和搜索结果里。
---
```

## 2. 直接在 Markdown 里使用 Vue & Valance UI 组件

因为 `docs/.vitepress/theme/index.ts` 已经全局注册了 `ValanceUI` 组件库以及本站自定义组件，你可以像写 HTML 一样在任意文章中穿插交互组件：

<VlCard
  title="在 Markdown 中直接渲染的 VlCard"
  accent-side="left"
  accent-tone="primary"
  surface="surface"
  padding="md"
>
  <p style="margin: 0 0 10px 0;">
    这是一张直接写在 <code>docs/posts/04-writing-with-vitepress-and-vue.md</code> 里的原生 Valance UI Vue 组件，它会跟随全站明暗模式、主辅色对调与 Monet 调色板实时变化！
  </p>
  <div style="display: flex; gap: 6px; flex-wrap: wrap;">
    <VlBadge tone="primary" variant="solid" size="sm">Vue 3 SFC</VlBadge>
    <VlBadge tone="secondary" size="sm">Valance UI</VlBadge>
    <VlTag size="sm"># 零阴影几何</VlTag>
  </div>
</VlCard>

你也可以在任意文章中嵌入 `<MizaukaHrtCounter />` 或 `<MizaukaProjects compact />`。

## 3. 本地预览与自动部署

```bash
# 本地启动开发服务器（会自动同步画板与语言统计图）
pnpm dev

# 类型检查
pnpm typecheck

# 静态构建（产物输出至 docs/.vitepress/dist）
pnpm build
```

推送至 `main` 分支后，`.github/workflows/deploy-pages.yml` 会自动执行构建并部署到 GitHub Pages。
