<script setup lang="ts">
import { ValanceLayout } from '@mizauka/valance-ui-vitepress-theme'
import { VlIcon } from '@mizauka/valance-ui-vue'
import MizaukaShowcase from './MizaukaShowcase.vue'
import MizaukaSideLinks from './MizaukaSideLinks.vue'
</script>

<template>
  <ValanceLayout>
    <template #titlebar-right>
      <a
        href="https://github.com/Mizauka"
        target="_blank"
        rel="noopener noreferrer"
        class="mz-titlebar-github shape-rect"
        title="访问 Mizauka 的 GitHub 主页"
        aria-label="访问 Mizauka 的 GitHub 主页"
      >
        <VlIcon name="github" :size="15" />
      </a>
    </template>

    <template #home-hero-after>
      <MizaukaShowcase />
    </template>

    <template #right-panel-after>
      <MizaukaSideLinks />
    </template>
  </ValanceLayout>
</template>

<style scoped>
.mz-titlebar-github {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  color: var(--text-secondary);
  background-color: transparent;
  transition:
    background-color 0.16s var(--ease-nonlinear),
    color 0.16s var(--ease-nonlinear);
}

.mz-titlebar-github:hover {
  background-color: var(--accent-primary-soft);
  color: var(--accent-primary-text);
}
</style>
