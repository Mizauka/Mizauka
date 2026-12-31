<script setup lang="ts">
import { VlButton, VlCard, VlIcon } from '@mizauka/valance-ui-vue'
import { useBlogState } from '@mizauka/valance-ui-vitepress-theme'
import { MIZAUKA_SOCIAL_LINKS } from '../data/projects'
import MizaukaHrtCounter from './MizaukaHrtCounter.vue'

const { openPath } = useBlogState()
</script>

<template>
  <div class="mz-side-wrap">
    <VlCard
      title="水渍的传送门"
      accent-side="left"
      accent-tone="primary"
      surface="elevated"
      padding="sm"
    >
      <div class="mz-side-stack">
        <MizaukaHrtCounter compact />

        <div class="mz-side-links">
          <a
            v-for="item in MIZAUKA_SOCIAL_LINKS"
            :key="item.href"
            :href="item.href"
            target="_blank"
            rel="noopener noreferrer"
            class="mz-side-link shape-rect"
          >
            <span class="mz-side-link-left">
              <VlIcon :name="item.icon" :size="13" />
              <span>{{ item.label }}</span>
            </span>
            <span class="mz-side-handle">{{ item.handle }}</span>
          </a>
        </div>

        <VlButton
          variant="secondary"
          size="sm"
          icon="code"
          block
          @click="openPath('/projects')"
        >
          浏览全部开源项目
        </VlButton>
      </div>
    </VlCard>
  </div>
</template>

<style scoped>
.mz-side-wrap {
  padding-bottom: 52px;
}

.mz-side-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mz-side-links {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mz-side-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px;
  background-color: var(--bg-surface);
  border: 1px solid var(--divider-hairline);
  color: var(--text-primary);
  font-size: var(--ui-font-xs);
  font-weight: 700;
  text-decoration: none;
  transition:
    background-color 0.16s var(--ease-nonlinear),
    border-color 0.16s var(--ease-nonlinear);
}

.mz-side-link:hover {
  background-color: var(--accent-primary-soft);
  border-color: var(--accent-primary);
}

.mz-side-link-left {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.mz-side-handle {
  font-family: var(--font-mono);
  color: var(--text-muted);
  font-weight: 600;
}
</style>
