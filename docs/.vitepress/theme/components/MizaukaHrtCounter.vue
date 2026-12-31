<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { VlBadge, VlIcon } from '@mizauka/valance-ui-vue'

defineProps<{
  compact?: boolean
}>()

const START_DATE_UTC = Date.UTC(2024, 9, 24) // 2024-10-24
const elapsedDays = ref<number | null>(null)

onMounted(() => {
  const now = new Date()
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  const diff = Math.floor((todayUtc - START_DATE_UTC) / 86_400_000)
  elapsedDays.value = Math.max(1, diff + 1)
})
</script>

<template>
  <div class="mz-hrt-pill shape-rect" :class="{ compact }">
    <span class="mz-hrt-bar shape-rect" aria-hidden="true" />
    <VlIcon name="sparkles" :size="compact ? 13 : 14" />
    <span class="mz-hrt-label">HRT in · 2024.10.24 (MtF)</span>
    <VlBadge v-if="elapsedDays !== null" tone="secondary" variant="solid" size="xs">
      Day {{ elapsedDays }}
    </VlBadge>
  </div>
</template>

<style scoped>
.mz-hrt-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px 6px 13px;
  background-color: var(--bg-elevated);
  border: 1px solid var(--divider-hairline);
  color: var(--text-primary);
  font-size: var(--ui-font-xs);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.3;
  flex-wrap: wrap;
}

.mz-hrt-pill.compact {
  width: 100%;
  justify-content: space-between;
  padding: 7px 10px 7px 13px;
}

.mz-hrt-bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background-color: var(--accent-secondary);
}

.mz-hrt-label {
  font-family: var(--font-mono);
  color: var(--text-secondary);
}
</style>
