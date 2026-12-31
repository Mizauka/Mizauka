---
title: 你好，这里是水渍的数字花园
date: '2026-12-30'
category: 站点日志
featured: true
tags:
  - VitePress
  - Vue 3
  - ValanceUI
  - 博客
description: 把 GitHub 个人特殊仓库 Mizauka/Mizauka 扩展为基于 VitePress、Vue 3 与 Valance UI 主题的个人博客工作台。
---

欢迎来到 **Mizauka_**！这是直接部署在我的 GitHub 个人特殊仓库 [`Mizauka/Mizauka`](https://github.com/Mizauka/Mizauka) 中的个人博客与数字花园。

## 为什么把博客放进特殊仓库？

GitHub 的同名仓库 `Mizauka/Mizauka` 平时只用来承载个人主页 `README.md` 和每日自动更新的语言统计图。现在，在完全不影响主页 README 与 `stats.yml` 自动更新的前提下，我把整个站点放进了 `docs/` 目录：

- **同一份身份档案**：仓库里的 `画板.png`、`profile.png` 以及每日刷新的 `stats/leaderboard_by_weighted.png` 会在构建时自动同步到博客资源目录，主页与博客保持一致的视觉记忆。
- **零摩擦写作流程**：只要在 `docs/posts/` 下新建一篇 `.md` 文件并推送到 `main`，GitHub Actions 就会自动构建并发布到 GitHub Pages。
- **真正的阅读工作台**：基于自己编写的 `@mizauka/valance-ui-vitepress-theme`，桌面端拥有可拖拽三栏分屏、多标签阅读与 `Ctrl+K` 全文指令搜索；移动端拥有 120Hz 手势推挤抽屉与 Dock-to-Sheet 面板。

## 本站结构一览

| 路径 | 内容 |
| --- | --- |
| `/` | 首页视觉横幅、代表项目预览与文章筛选看板 |
| `/projects` | 开源项目交互式索引 + 每日自动更新的语言统计图 |
| `/archive` | 按年份与标签索引的时间线归档 |
| `/about` | 关于水渍、画作档案与各平台传送门 |

::: tip 试着玩一玩工作台功能
点击左侧活动栏最下方的 **齿轮图标**（或手机端上拉底部 Dock），可以实时切换 **亮色暖纸 / 暗色炭岩**、**主辅色对调**、**15 套内置调色板（含 Pride 配色）** 以及 **字号 / 行距 / 衬线字体**！
:::

接下来，这里会慢慢记录代码折腾、设计系统笔记、跨端实验以及绘画相关的零碎想法。欢迎常来看看。
