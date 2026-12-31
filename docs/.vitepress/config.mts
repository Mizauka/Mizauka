import { defineValanceConfig } from '@mizauka/valance-ui-vitepress-theme/config'

const rawBase = process.env.VITEPRESS_BASE || '/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

export default defineValanceConfig({
  base,
  title: 'Mizauka_ · 水渍的博客',
  description: '这里是水渍，随机刷新的一般人类。使用代码以及我的绘画与您交流。',
  lang: 'zh-CN',
  cleanUrls: true,
  storagePrefix: 'mizauka-blog',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${base}images/profile.png` }],
    ['meta', { name: 'author', content: 'Mizauka' }],
  ],
  markdown: {
    headers: {
      level: [2, 3],
    },
  },
  themeConfig: {
    brandTitle: 'Mizauka_',
    brandTag: 'DIGITAL GARDEN',
    heroTitle: '这里是水渍，用代码与绘画与你交流',
    heroSubtitle:
      '随机刷新的一般人类，计算机与绘画设计的不擅长者。高中在读，构建 Valance UI、The Valence Project 与 LangCore Live2D Studio；在这里记录前端工程、扁平几何美学、跨端折腾与绘画随想。',
    footerNote: 'Mizauka · VitePress + Vue 3 + Valance UI',
    paletteDefault: 'valance',
    accentDefault: 'default',
    mobileBottomMode: 'unified',
    author: {
      name: 'Mizauka (水渍)',
      role: 'High School Student · Code & Illustration',
      bio: '随机刷新的一般人类，计算机与绘画设计的不擅长者。使用代码以及我的绘画与您交流。',
      avatar: `${base}images/profile.png`,
      links: [
        { label: 'GitHub', href: 'https://github.com/Mizauka', icon: 'github' },
        { label: 'X (@mizauka_)', href: 'https://x.com/mizauka_', icon: 'globe' },
        { label: 'X (@qitide)', href: 'https://x.com/qitide', icon: 'globe' },
        { label: 'Pixiv', href: 'https://www.pixiv.net/users/103346030', icon: 'palette' },
      ],
    },
    nav: [
      { text: '首页文章', link: '/', icon: 'home' },
      { text: '开源项目', link: '/projects', icon: 'code' },
      { text: '时间线归档', link: '/archive', icon: 'archive' },
      { text: '关于水渍', link: '/about', icon: 'user' },
    ],
  },
})
