import type { Theme } from 'vitepress'
import '@mizauka/valance-ui-vitepress-theme/style.css'
import './styles/custom.css'
import { createValanceTheme } from '@mizauka/valance-ui-vitepress-theme'
import { data as posts } from '../posts.data.mjs'
import MizaukaLayout from './components/MizaukaLayout.vue'
import MizaukaProjects from './components/MizaukaProjects.vue'
import MizaukaHrtCounter from './components/MizaukaHrtCounter.vue'

const baseTheme = createValanceTheme({
  posts,
})

const theme: Theme = {
  ...baseTheme,
  Layout: MizaukaLayout,
  enhanceApp(ctx) {
    baseTheme.enhanceApp?.(ctx)
    ctx.app.component('MizaukaProjects', MizaukaProjects)
    ctx.app.component('MizaukaHrtCounter', MizaukaHrtCounter)
  },
}

export default theme
