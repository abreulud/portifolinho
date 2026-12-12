<script setup lang="ts">
import { computed, ref } from 'vue'

import PageHeader from '@/components/PageHeader.vue'
import WriteupList from '@/components/WriteupList.vue'
import { useLocale } from '@/composables/useLocale'
import type { Post, PostCategory } from '@/types/content'

type Filter = 'all' | PostCategory

const filters: Filter[] = ['all', 'writeup', 'learning']

const { copy } = useLocale()
const activeFilter = ref<Filter>('all')

const visiblePosts = computed(() =>
  copy.value.posts.items.filter(
    (post) => activeFilter.value === 'all' || post.category === activeFilter.value
  )
)

// Posts sem data (os "em breve") entram no ano atual.
const postsByYear = computed(() => {
  const groups = new Map<string, Post[]>()
  const currentYear = String(new Date().getFullYear())

  for (const post of visiblePosts.value) {
    const year = post.publishedAt?.slice(0, 4) ?? currentYear
    groups.set(year, [...(groups.get(year) ?? []), post])
  }

  return [...groups.entries()].sort(([a], [b]) => b.localeCompare(a))
})
</script>

<template>
  <main>
    <PageHeader :title="copy.posts.sectionTitle" :intro="copy.posts.pageIntro" />

    <div class="filters" role="group" :aria-label="copy.posts.filterLabel">
      <button
        v-for="filter in filters"
        :key="filter"
        type="button"
        class="filter"
        :aria-pressed="activeFilter === filter"
        @click="activeFilter = filter"
      >
        {{ filter === 'all' ? copy.posts.filterAll : filter }}
      </button>
    </div>

    <section v-for="[year, posts] in postsByYear" :key="year" class="year-group">
      <h2 class="year">{{ year }}</h2>
      <WriteupList :posts="posts" />
    </section>

    <p v-if="!visiblePosts.length" class="empty">{{ copy.posts.emptyFilter }}</p>
  </main>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: 28px;
}

.filter {
  min-height: 36px;
  padding: 7px 14px;
  color: var(--text-secondary);
  background: none;
  border: 1px solid var(--border);
  border-radius: var(--radius-chip);
  font-size: 14.5px;
  font-weight: 500;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.filter[aria-pressed='true'] {
  color: var(--canvas);
  background: var(--ink);
  border-color: var(--ink);
}

.year-group {
  margin-top: 34px;
}

.year {
  padding-bottom: 10px;
  color: var(--text-muted);
  border-bottom: 1px solid var(--border-strong);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0;
}

.empty {
  margin-top: 34px;
  color: var(--text-muted);
}

@media (hover: hover) {
  .filter:hover {
    border-color: var(--border-strong);
  }
}

@media (max-width: 640px) {
  .filter {
    min-height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .filter {
    transition: none;
  }
}
</style>
