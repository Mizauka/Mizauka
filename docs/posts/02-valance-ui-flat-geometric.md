---
title: 从 CatsOnPlains 到 Valance UI：扁平几何与零阴影设计笔记
date: '2026-12-26'
category: 设计系统
tags:
  - ValanceUI
  - 扁平几何
  - M3 Expressive
  - CSS
description: 梳理 Valance UI 的三大几何轮廓、零阴影纪律、暖纸与炭岩双底色，以及跨 Vue / React / Flutter 的一致性思考。
---

在做 **CatsOnPlains** 阅读器与 **The-Valence-Project** 药历工作台的过程中，逐渐沉淀出了一套让我自己越用越顺手的界面语言——也就是现在的 [`ValanceUI`](https://github.com/Mizauka/ValanceUI)。

## 三大几何形态与零阴影纪律

很多界面之所以显得杂乱，往往源于混用了五花八门的 `border-radius: 6px / 8px / 12px` 与层层叠叠的模糊阴影。Valance UI 从一开始就立下三条克制的几何纪律：

1. **纯直角矩形（`0px` / `.shape-rect`）**：用于工作台容器、分屏面板、文章卡片、工具栏与常规输入框，强调平面印刷与几何网格的秩序感。
2. **纯正圆形（`.shape-circle`）**：用于头像、状态点与图标按钮的变形目标，动画过程中使用精确 `px` 半径避免 `% -> px` 插值抖动。
3. **纯胶囊形（`.shape-pill`）**：曲率严格等于高度的一半，用于搜索框、标签按钮与移动端悬浮 Dock，绝不滥用 `9999px` 破坏过渡曲线。

与此同时，全站**禁止任何 `box-shadow`、`drop-shadow` 与 `text-shadow`**，层级完全依靠表面明度差（`--bg-base` / `--bg-surface` / `--bg-elevated`）、`1px` 发丝线（`--divider-hairline`）与左侧高饱和度强调条来区分。

## 暖纸与炭岩：为什么不是纯白与纯黑？

- **亮色模式（Bright Rice-White `#FDFCF9`）**：保持 `L* > 90` 的高明度通透感，但比刺眼的 `#FFFFFF` 多一丝纸张的暖意，长时间阅读更柔和。
- **暗色模式（Dark Cool Slate Charcoal `#273033`）**：带有轻微冷青底调的深炭岩，比纯黑更耐看，也与主副强调色（暖橙 `#FA871E` × 晴青 `#1EB5A8`）形成清晰对比。

搭配 CSS View Transition 的圆形扩散动画，切换亮暗模式或切换 15 套调色板（含 Monet 智能取色与 Pride 主题）时，页面像墨水在纸面晕开一样自然。

## 面向 120Hz 触控屏的交互细节

在移动端，很多 Web 侧边栏会因为 JS 逐帧改 `transform` 而掉帧或和浏览器原生手势打架。Valance UI 把移动端抽屉（`VlPushDrawer`）与分页器（`VlSnapPager`）建立在浏览器原生 `scroll-snap` 与合成器滚动管线上，同时在桌面端保留 IDE 风格的 `VlSplitPane` 可拖拽三栏与 `VlTabBar` 多标签体验。

> 好的工具界面不应该抢走内容的风头，但当手指划过或快捷键按下时，它应当给你清晰、干脆、毫无拖泥带水的几何反馈。
