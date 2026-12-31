<script setup lang="ts">
import { withBase } from 'vitepress'
import { VlBadge, VlIcon } from '@mizauka/valance-ui-vue'
import { MIZAUKA_SOCIAL_LINKS } from '../data/projects'
import MizaukaHrtCounter from './MizaukaHrtCounter.vue'
import MizaukaProjects from './MizaukaProjects.vue'

const bannerSrc = withBase('/images/banner.png')
</script>

<template>
  <div class="mz-home-showcase">
    <!-- Artwork Banner & Identity Strip -->
    <section class="mz-banner-card shape-rect" aria-label="水渍个人视觉横幅">
      <div class="mz-banner-frame shape-rect">
        <img
          :src="bannerSrc"
          alt="Mizauka 原创角色与几何标识横幅画作"
          width="1200"
          height="480"
          fetchpriority="high"
          class="mz-banner-img"
        />
      </div>

      <div class="mz-banner-strip">
        <div class="mz-banner-meta">
          <VlBadge tone="primary" variant="solid" size="xs">CODE × ART</VlBadge>
          <MizaukaHrtCounter />
        </div>

        <nav class="mz-social-row" aria-label="社交与作品链接">
          <a
            v-for="item in MIZAUKA_SOCIAL_LINKS"
            :key="item.href"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            class="mz-social-pill shape-pill"
          >
            <VlIcon :name="item.icon" :size="13" />
            <span>{{ item.label }}</span>
          </a>
        </nav>
      </div>
    </section>

    <!-- Featured Open Source Projects -->
    <MizaukaProjects compact />
  </div>
</template>

<style scoped>
.mz-home-showcase {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.mz-banner-card {
  display: flex;
  flex-direction: column;
  background-color: var(--bg-surface);
  border: 1px solid var(--divider-hairline);
  overflow: hidden;
}

.mz-banner-frame {
  width: 100%;
  aspect-ratio: 5 / 2;
  background-color: var(--bg-elevated);
  border-bottom: 1px solid var(--divider-hairline);
  overflow: hidden;
}

.mz-banner-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.mz-banner-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 16px;
}

.mz-banner-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.mz-social-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.mz-social-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 12px;
  background-color: var(--bg-elevated);
  border: 1px solid var(--divider-hairline);
  color: var(--text-primary);
  font-size: var(--ui-font-xs);
  font-weight: 700;
  text-decoration: none;
  transition:
    background-color 0.16s var(--ease-nonlinear),
    border-color 0.16s var(--ease-nonlinear),
    color 0.16s var(--ease-nonlinear);
}

.mz-social-pill:hover {
  background-color: var(--accent-primary);
  border-color: var(--accent-primary);
  color: var(--accent-primary-ink);
}
</style>
