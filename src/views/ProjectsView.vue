<script setup lang="ts">
import { computed } from 'vue'

import PageHeader from '@/components/PageHeader.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { sortByIndex } from '@/content/projects'
import { useLocale } from '@/composables/useLocale'

const { copy } = useLocale()
const projects = computed(() => sortByIndex(copy.value.projects.items))
</script>

<template>
  <main>
    <PageHeader :title="copy.projects.pageTitle" :intro="copy.projects.pageIntro" />

    <div class="project-list">
      <ProjectCard
        v-for="(project, index) in projects"
        :key="project.slug"
        :project="project"
        :variant="index === 0 ? 'large' : 'row'"
        heading-level="h2"
        :reveal-delay="index * 90"
      />
    </div>
  </main>
</template>

<style scoped>
.project-list {
  display: grid;
  gap: var(--space-4);
  margin-top: 40px;
}
</style>
