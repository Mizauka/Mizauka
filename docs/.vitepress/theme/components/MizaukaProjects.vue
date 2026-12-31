<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  VlBadge,
  VlButton,
  VlIcon,
  VlSegmentedControl,
  VlTag,
  type SegmentOption,
} from '@mizauka/valance-ui-vue'
import { useBlogState } from '@mizauka/valance-ui-vitepress-theme'
import { MIZAUKA_PROJECTS, type ProjectCategory } from '../data/projects'

const props = withDefaults(
  defineProps<{
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

type FilterValue = 'all' | ProjectCategory

const activeFilter = ref<FilterValue>('all')
const { openPath } = useBlogState()

const filterOptions: SegmentOption<FilterValue>[] = [
  { value: 'all', label: '全部项目' },
  { value: 'design-web', label: '设计与 Web' },
  { value: 'valence', label: 'Valence 生态' },
  { value: 'tools', label: '工具与底层' },
]

const categoryLabel: Record<ProjectCategory, string> = {
  'design-web': '设计与 Web',
  valence: 'Valence 生态',
  tools: '工具与底层',
}

const visibleProjects = computed(() => {
  if (props.compact) {
    return MIZAUKA_PROJECTS.filter((p) => p.featured)
  }
  if (activeFilter.value === 'all') {
    return MIZAUKA_PROJECTS
  }
  return MIZAUKA_PROJECTS.filter((p) => p.category === activeFilter.value)
})
</script>

<template>
  <section class="mz-projects" aria-label="Mizauka 开源项目展示">
    <div class="mz-projects-head">
      <div class="mz-projects-title-wrap">
        <VlBadge tone="secondary" variant="solid" size="xs">OPEN SOURCE</VlBadge>
        <h2 class="mz-projects-heading">
          {{ compact ? '代表项目与作品' : '开源项目索引' }}
        </h2>
      </div>

      <VlButton
        v-if="compact"
        variant="ghost"
        size="xs"
        icon-right="arrow-right"
        @click="openPath('/projects')"
      >
        查看全部 {{ MIZAUKA_PROJECTS.length }} 个项目
      </VlButton>

      <VlSegmentedControl
        v-else
        v-model="activeFilter"
        :options="filterOptions"
        size="sm"
        surface="activity"
        aria-label="按分类筛选项目"
      />
    </div>

    <div class="mz-projects-grid" :class="{ compact }">
      <article
        v-for="project in visibleProjects"
        :key="project.id"
        class="mz-project-card shape-rect"
      >
        <span class="mz-card-accent shape-rect" aria-hidden="true" />

        <header class="mz-card-header">
          <div class="mz-card-badges">
            <VlBadge tone="primary" size="xs">{{ project.language }}</VlBadge>
            <VlBadge tone="secondary" size="xs">{{ categoryLabel[project.category] }}</VlBadge>
          </div>
          <h3 class="mz-card-title">
            <a
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="card-link"
            >
              {{ project.name }}
            </a>
          </h3>
        </header>

        <p class="mz-card-summary">{{ project.summary }}</p>

        <footer class="mz-card-footer">
          <div class="mz-card-tags">
            <VlTag v-for="tag in project.tags" :key="tag" size="sm">
              {{ tag }}
            </VlTag>
          </div>

          <div class="mz-card-links">
            <a
              v-if="project.demoUrl"
              :href="project.demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mz-demo-link shape-pill"
            >
              <VlIcon name="external-link" :size="12" />
              <span>{{ project.demoLabel ?? '在线预览' }}</span>
            </a>
            <span class="mz-repo-hint" aria-hidden="true">
              <VlIcon name="github" :size="13" />
              <span>源码</span>
            </span>
          </div>
        </footer>
      </article>
    </div>
  </section>
</template>

<style scoped>
.mz-projects {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mz-projects-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.mz-projects-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.mz-projects-heading {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 16px;
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1.3;
}

.mz-projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}

.mz-projects-grid.compact {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.mz-project-card {
  container-type: inline-size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px 16px 14px 20px;
  background-color: var(--bg-surface);
  border: 1px solid var(--divider-hairline);
  transition:
    background-color 0.18s var(--ease-nonlinear),
    border-color 0.18s var(--ease-nonlinear);
}

.mz-project-card:has(a.card-link:hover) {
  background-color: var(--bg-elevated);
  border-color: var(--accent-primary);
}

.mz-project-card:has(a.card-link:focus-visible) {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

.mz-project-card:has(a.card-link) :is(a:not(.card-link), button) {
  position: relative;
  z-index: 1;
}

.mz-card-accent {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background-color: var(--accent-secondary);
  transition: background-color 0.18s var(--ease-nonlinear);
}

.mz-project-card:has(a.card-link:hover) .mz-card-accent {
  background-color: var(--accent-primary);
}

.mz-card-header {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mz-card-badges {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.mz-card-title {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 15px;
  font-weight: 800;
  line-height: 1.35;
}

.mz-card-title a.card-link {
  color: var(--text-primary);
  text-decoration: none;
}

.mz-card-title a.card-link:focus-visible {
  outline: none;
}

.mz-card-title a.card-link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.mz-card-summary {
  margin: 0;
  font-size: var(--ui-font-sm);
  color: var(--text-secondary);
  line-height: 1.6;
  flex: 1;
}

.mz-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px solid var(--divider-hairline);
}

.mz-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.mz-card-links {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.mz-demo-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  font-size: var(--ui-font-xs);
  font-weight: 700;
  color: var(--accent-secondary-ink);
  background-color: var(--accent-secondary);
  text-decoration: none !important;
  transition: opacity 0.16s ease;
}

.mz-demo-link:hover {
  opacity: 0.88;
}

.mz-repo-hint {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--ui-font-xs);
  font-weight: 700;
  color: var(--accent-primary-text);
  white-space: nowrap;
}

@container (max-width: 310px) {
  .mz-card-footer {
    flex-direction: column;
    align-items: flex-start;
  }

  .mz-card-links {
    margin-left: 0;
  }
}

@media (max-width: 760px) {
  .mz-projects-grid.compact {
    grid-template-columns: 1fr;
  }
}
</style>
