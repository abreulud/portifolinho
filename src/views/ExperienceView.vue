<script setup lang="ts">
import { ref } from 'vue'

import ExperienceEntryItem from '@/components/ExperienceEntryItem.vue'
import ExperienceToolbox from '@/components/ExperienceToolbox.vue'
import PageHeader from '@/components/PageHeader.vue'
import { useLocale } from '@/composables/useLocale'
import { vReveal } from '@/directives/reveal'

const { copy } = useLocale()
const openSlug = ref<string | null>(copy.value.experience.entries[0]?.slug ?? null)

function toggleEntry(slug: string) {
  openSlug.value = openSlug.value === slug ? null : slug
}
</script>

<template>
  <main>
    <PageHeader :title="copy.experience.pageTitle" :intro="copy.experience.pageIntro" />

    <div class="experience-list">
      <ExperienceEntryItem
        v-for="(entry, index) in copy.experience.entries"
        :key="entry.slug"
        v-reveal="index * 90"
        :entry="entry"
        :is-open="openSlug === entry.slug"
        @toggle="toggleEntry(entry.slug)"
      />
    </div>

    <ExperienceToolbox
      v-reveal
      :areas="copy.experience.toolbox"
      :title="copy.experience.toolboxLabel"
    />
  </main>
</template>

<style scoped>
.experience-list {
  margin-top: 36px;
  border-top: 1px solid var(--border);
}
</style>
