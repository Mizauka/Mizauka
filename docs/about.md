---
title: 关于水渍 (Mizauka)
category: 关于
date: '2026-12-30'
tags:
  - Mizauka
  - About
  - Code
  - Illustration
---

<script setup>
import { withBase } from 'vitepress'
</script>

<MizaukaHrtCounter />

## 你好，这里是水渍

> 这里是水渍，随机刷新的一般人类，计算机与绘画设计的不擅长者。  
> 使用代码以及我的绘画与您交流。

高中在读，喜欢把**扁平几何平面设计**、**顺滑的交互物理**和**二次元插画表达**揉进同一个数字空间里。这个博客直接生长在我的 GitHub 个人特殊仓库 [`Mizauka/Mizauka`](https://github.com/Mizauka/Mizauka) 中，既保留了 GitHub 主页的 README 展示与每日语言统计，又通过 **VitePress + Vue 3 + Valance UI** 扩展成一个随时可写、可交互的个人阅读工作台。

## About Me (EN)

> This is Mizauka, a random refresh of ordinary human, not well with computer and painting design.  
> Use codes and my paintings to communicate with you.

High school student exploring frontend engineering, design systems, cross-platform apps, WebGL2 tooling, and digital illustration.

## 视觉档案

<div class="mz-art-grid">
  <figure class="mz-figure shape-rect">
    <img
      :src="withBase('/images/banner.png')"
      alt="Mizauka 原创角色与几何标识横幅"
      width="1200"
      height="480"
      loading="lazy"
    />
    <figcaption>画板.png · Mizauka_ Header Artwork</figcaption>
  </figure>

  <figure class="mz-figure shape-rect">
    <img
      :src="withBase('/images/profile.png')"
      alt="Love & Lovers_ 黑白剪影作品"
      width="710"
      height="520"
      loading="lazy"
    />
    <figcaption>profile.png · Love &amp; Lovers_</figcaption>
  </figure>
</div>

## 在这些地方找到我

| 平台 | 账号 / 地址 | 说明 |
| --- | --- | --- |
| GitHub | [github.com/Mizauka](https://github.com/Mizauka) | 开源项目、设计系统与实验代码 |
| X (中文) | [@mizauka_](https://x.com/mizauka_) | 日常碎片、绘画进度与折腾记录 |
| X (EN) | [@qitide](https://x.com/qitide) | English updates & projects |
| Pixiv | [users/103346030](https://www.pixiv.net/users/103346030) | 插画与角色设定作品 |

## 关于本站技术栈

- **框架**：VitePress 1.6 + Vue 3.5 + TypeScript
- **主题与组件**：[`@mizauka/valance-ui-vitepress-theme`](https://github.com/Mizauka/ValanceUI) 与 `@mizauka/valance-ui-vue`
- **视觉规范**：纯直角 / 正圆 / 胶囊三大几何轮廓、零阴影、Bright Rice-White (`#FDFCF9`) × Dark Slate (`#273033`)、内置 15 套明亮与 Pride 配色及 Monet 自适应取色引擎
- **快捷操作**：桌面端按 `Ctrl+K`（或 `Cmd+K`）打开全局指令与文章检索；按 `Ctrl+B` / `Ctrl+Shift+B` 折叠左右工作台面板
