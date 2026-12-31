---
title: The Valence Project 与跨端工程探索
date: '2026-12-20'
category: 工程随笔
tags:
  - Vue 3
  - Flutter
  - Live2D
  - WebGL2
description: 回顾从 Valence 药历与 PK/PD 工具链，到 LangCore Live2D Studio WebGL2 面捕工作台的跨技术栈折腾历程。
---

翻看自己 GitHub 上的仓库列表，大概能看出两条并行生长的线索：一条是围绕 **Valence** 展开的药历记录与跨端工具链，另一条则是围绕 **视觉表达、设计与 Live2D 交互** 展开的创作型项目。

## Valence 生态：从数据模型到多端客户端

为了把记录、药代动力学（PK/PD）曲线估算和跨平台体验串起来，这个系列拆成了几个职责清晰的仓库：

- **[The-Valence-Project](https://github.com/Mizauka/The-Valence-Project)**：基于 Vue 3 与 `@mizauka/valance-ui-vue` 的 Web 工作台版本，把三栏分屏、手势导航与返回栈都接入到了真实业务里。
- **[ValenceClient](https://github.com/Mizauka/ValenceClient)** & **[ValanceUIFlutter](https://github.com/Mizauka/ValanceUIFlutter)**：使用 Dart / Flutter 实现的移动端方案，配合 `ValencePKPD` 与 `ValenceDrugDataList` 共享核心计算与数据定义。
- **[ValenceYou](https://github.com/Mizauka/ValenceYou)**：面向 Android 平台的 Kotlin 原生尝试。

不同技术栈之间来回切换虽然折腾，但最大的收获是：**当你在 Web（Vue / React）和 Flutter 之间实现同一套设计规范时，会逼着自己把设计 Token、状态机和交互物理抽象得无比干净。**

## LangCore Live2D Studio：把画画和代码连起来

另一个投入了很多热情的项目是 **[LangCore Live2D Studio](https://github.com/Mizauka/langcore-live2d-studio)**（语核酱公益站）——一个基于 WebGL2 的开源 Live2D 动画与本地面捕工作台，并配套了 [`langcore-live2d-package-template`](https://github.com/Mizauka/langcore-live2d-package-template) 方便打包和分发模型资源。

对我来说，写代码和画画从来不是割裂的两件事：画画决定我想表达什么氛围，代码决定这份氛围能不能动起来、能不能被其他人打开浏览器就直接体验到。

## 其他趁手的小工具

除了大一点的项目，平时遇到顺手想修的痛点也会写点小工具：

- **[MosaicMKVMuxer](https://github.com/Mizauka/MosaicMKVMuxer) + [3m-Core](https://github.com/Mizauka/3m-Core)**：C# 界面搭配 Rust 核心的 MKV 封装工具。
- **[XLangFix](https://github.com/Mizauka/XLangFix)**：专治 X / Twitter 把中文推文错误标成 `lang="ja"` 导致汉字渲染成日文字形的小脚本。
- **[ShellCraft](https://github.com/Mizauka/ShellCraft)**：用 Rust 练手折腾的命令行小实验。
