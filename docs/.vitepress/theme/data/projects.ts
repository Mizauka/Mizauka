export type ProjectCategory = 'design-web' | 'valence' | 'tools'

export interface MizaukaProjectItem {
  id: string
  name: string
  repo: string
  url: string
  demoUrl?: string
  demoLabel?: string
  language: string
  category: ProjectCategory
  summary: string
  tags: string[]
  featured?: boolean
}

export const MIZAUKA_SOCIAL_LINKS = [
  { label: 'GitHub', handle: '@Mizauka', href: 'https://github.com/Mizauka', icon: 'github' as const },
  { label: 'X (中文)', handle: '@mizauka_', href: 'https://x.com/mizauka_', icon: 'globe' as const },
  { label: 'X (EN)', handle: '@qitide', href: 'https://x.com/qitide', icon: 'globe' as const },
  { label: 'Pixiv', handle: '103346030', href: 'https://www.pixiv.net/users/103346030', icon: 'palette' as const },
]

export const MIZAUKA_PROJECTS: MizaukaProjectItem[] = [
  {
    id: 'valance-ui',
    name: 'ValanceUI',
    repo: 'Mizauka/ValanceUI',
    url: 'https://github.com/Mizauka/ValanceUI',
    demoUrl: 'https://mizauka.github.io/ValanceUI/',
    demoLabel: '在线演示',
    language: 'TypeScript',
    category: 'design-web',
    summary:
      '跨框架扁平几何 + M3 Expressive 设计系统，单核覆盖 Vue 3、React 18/19 组件库、Monet 取色引擎、120Hz 手势物理与本站所用的 VitePress 博客主题。',
    tags: ['Design System', 'Vue 3', 'React', 'VitePress'],
    featured: true,
  },
  {
    id: 'langcore-live2d-studio',
    name: 'LangCore Live2D Studio',
    repo: 'Mizauka/langcore-live2d-studio',
    url: 'https://github.com/Mizauka/langcore-live2d-studio',
    demoUrl: 'https://langcore-live2d-studio.togetherconsider.workers.dev',
    demoLabel: '公益站',
    language: 'C++ / WebGL2',
    category: 'design-web',
    summary:
      '语核酱公益站 · 开源 WebGL2 Live2D 动画与本地面捕工作台，支持模型包模板化分发与浏览器端低延迟交互。',
    tags: ['Live2D', 'WebGL2', '面捕工作台'],
    featured: true,
  },
  {
    id: 'the-valence-project',
    name: 'The-Valence-Project',
    repo: 'Mizauka/The-Valence-Project',
    url: 'https://github.com/Mizauka/The-Valence-Project',
    language: 'Vue',
    category: 'valence',
    summary:
      '药历记录与血药浓度分析 Web 工作台，全面接入 Valance UI 三档响应式分屏、手势导航、自绘表单与返回栈。',
    tags: ['Vue 3', 'PK/PD', 'Valance UI'],
    featured: true,
  },
  {
    id: 'valence-client',
    name: 'ValenceClient',
    repo: 'Mizauka/ValenceClient',
    url: 'https://github.com/Mizauka/ValenceClient',
    language: 'Dart / Flutter',
    category: 'valence',
    summary:
      'Valence 生态跨平台客户端实现，与 ValencePKPD、ValenceDrugDataList 及 ValanceUIFlutter 协同提供移动端体验。',
    tags: ['Flutter', 'Dart', 'Cross-Platform'],
    featured: true,
  },
  {
    id: 'cats-on-plains',
    name: 'CatsOnPlains',
    repo: 'Mizauka/CatsOnPlains',
    url: 'https://github.com/Mizauka/CatsOnPlains',
    language: 'Vue',
    category: 'design-web',
    summary:
      '扁平几何长篇阅读工作台，也是 Valance UI 桌面三栏 / 平板双栏 / 手机推挤抽屉与二合一停靠面板的灵感源头之一。',
    tags: ['Vue', '阅读工作台', '几何排版'],
  },
  {
    id: 'valance-ui-flutter',
    name: 'ValanceUIFlutter',
    repo: 'Mizauka/ValanceUIFlutter',
    url: 'https://github.com/Mizauka/ValanceUIFlutter',
    language: 'Dart',
    category: 'design-web',
    summary: 'Valance UI 设计语言在 Flutter 端的原生实现，与 Web 端保持一致的零阴影几何轮廓与色彩体系。',
    tags: ['Flutter', 'Design System', 'M3 Expressive'],
  },
  {
    id: 'valence-you',
    name: 'ValenceYou',
    repo: 'Mizauka/ValenceYou',
    url: 'https://github.com/Mizauka/ValenceYou',
    language: 'Kotlin',
    category: 'valence',
    summary: '面向 Android 平台的 Kotlin 原生客户端探索，融合动态取色与轻量记录工作流。',
    tags: ['Kotlin', 'Android'],
  },
  {
    id: 'mosaic-mkv-muxer',
    name: 'MosaicMKVMuxer & 3m-Core',
    repo: 'Mizauka/MosaicMKVMuxer',
    url: 'https://github.com/Mizauka/MosaicMKVMuxer',
    language: 'C# / Rust',
    category: 'tools',
    summary: '面向音视频封装与字幕处理的 MKV 混流工具，前端界面采用 C#，底层高性能核心由 Rust（3m-Core）驱动。',
    tags: ['Rust', 'C#', 'MKV'],
  },
  {
    id: 'shellcraft',
    name: 'ShellCraft',
    repo: 'Mizauka/ShellCraft',
    url: 'https://github.com/Mizauka/ShellCraft',
    language: 'Rust',
    category: 'tools',
    summary: '使用 Rust 编写的命令行与终端辅助工具实验项目。',
    tags: ['Rust', 'CLI'],
  },
  {
    id: 'xlangfix',
    name: 'XLangFix',
    repo: 'Mizauka/XLangFix',
    url: 'https://github.com/Mizauka/XLangFix',
    language: 'JavaScript',
    category: 'tools',
    summary: '修复 X / Twitter 错误地将中文推文 HTML lang 属性标记为 jp 导致字体渲染错乱的小工具脚本。',
    tags: ['JavaScript', 'Typography', 'UserScript'],
  },
]
