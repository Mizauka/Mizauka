---
title: 开源项目与作品
category: 作品集
date: '2026-12-30'
tags:
  - Open Source
  - ValanceUI
  - Vue
  - Flutter
  - Rust
---

<script setup>
import { withBase } from 'vitepress'
</script>

这里整理了我在 GitHub（[@Mizauka](https://github.com/Mizauka)）上持续维护或折腾过的公开仓库，涵盖**扁平几何设计系统、WebGL2 Live2D 工作台、Valence 跨端生态**以及一些小巧的日常工具。

<MizaukaProjects />

## GitHub 编程语言统计

下方图表由本仓库的 `.github/workflows/stats.yml` 每日自动生成，并在构建博客时自动同步展示：

<figure class="mz-figure shape-rect">
  <img
    :src="withBase('/images/language-stats.png')"
    alt="Mizauka GitHub 编程语言统计排行榜"
    width="3260"
    height="1764"
    loading="lazy"
  />
  <figcaption>stats/leaderboard_by_weighted.png · Auto-updated daily via GitHub Actions</figcaption>
</figure>
