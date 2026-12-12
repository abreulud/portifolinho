<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
import type { ToolboxColumn } from '@/types/content'

defineProps<{
  areas: ToolboxColumn[]
  title: string
}>()
</script>

<template>
  <section class="toolbox">
    <SectionHeader :title="title" />

    <div v-for="area in areas" :key="area.label" class="toolbox-row">
      <h3 class="toolbox-area">{{ area.label }}</h3>
      <ul class="toolbox-pills">
        <li v-for="item in area.items" :key="item">{{ item }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.toolbox {
  margin-top: var(--space-8);
}

.toolbox :deep(.section-header) {
  margin-bottom: 0;
}

.toolbox-row {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: var(--space-5);
  padding-block: 22px;
  border-bottom: 1px solid var(--border);
}

.toolbox-area {
  font-size: 17px;
}

.toolbox-pills {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: var(--space-2);
  list-style: none;
}

.toolbox-pills li {
  padding: 6px 13px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-chip);
  font-size: 15px;
  font-weight: 500;
}

@media (max-width: 760px) {
  .toolbox-row {
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }
}
</style>
