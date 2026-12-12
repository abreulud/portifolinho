<script setup lang="ts">
import { computed } from 'vue'

import { getPostContent } from '@/content/posts'
import { useLocale } from '@/composables/useLocale'
import { vReveal } from '@/directives/reveal'
import type { Post } from '@/types/content'
import { formatShortDate } from '@/utils/formatDate'
import { readingMinutes } from '@/utils/readingTime'

const props = defineProps<{ posts: Post[] }>()

const { locale, copy } = useLocale()

// na home entram só os textos publicados, no máximo três;
// o "em breve" fica na página de write-ups
const published = computed(() =>
  props.posts.filter((post) => post.hasDetails && !post.locked && !post.placeholder).slice(0, 3)
)

function minutesFor(post: Post) {
  const content = getPostContent(post.slug, locale.value)
  return content ? readingMinutes(content) : null
}
</script>

<template>
  <div class="latest">
    <div class="latest-head">
      <h2 class="latest-title">{{ copy.posts.sectionTitle }}</h2>
      <p class="latest-intro">{{ copy.posts.homeIntro }}</p>
      <router-link to="/blog" class="latest-link">{{ copy.posts.viewAllPosts }}</router-link>
    </div>

    <ul class="latest-list">
      <li v-for="(post, index) in published" :key="post.slug" v-reveal="index * 80">
        <router-link :to="`/blog/${post.slug}`" class="entry">
          <span class="entry-meta">
            <time v-if="post.publishedAt" :datetime="post.publishedAt">
              {{ formatShortDate(post.publishedAt, locale) }}
            </time>
            <template v-if="minutesFor(post)">
              · {{ minutesFor(post) }} {{ copy.posts.minutesRead }}
            </template>
          </span>
          <span class="entry-title">{{ post.title }}</span>
          <span class="entry-excerpt">{{ post.excerpt }}</span>
        </router-link>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* título e explicação de um lado, lista do outro: muda o ritmo em relação
   aos cards de projetos logo acima */
.latest {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: var(--space-5) 56px;
  align-items: start;
  /* uma linha só em cima das duas colunas, assim o título e o primeiro
     texto começam na mesma altura */
  padding-top: 26px;
  border-top: 1px solid var(--border);
}

.latest-title {
  font-size: 22px;
  line-height: 1.2;
}

.latest-intro {
  max-width: 32ch;
  margin: 10px 0 14px;
  color: var(--text-secondary);
  font-size: 15.5px;
  line-height: 1.6;
}

.latest-link {
  color: var(--text-muted);
  font-size: 14.5px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.15s ease;
}

.latest-list {
  list-style: none;
}

.latest-list li:first-child .entry {
  padding-top: 4px;
}

.entry {
  display: grid;
  gap: 6px;
  padding-block: 22px;
  color: inherit;
  border-bottom: 1px solid var(--border);
  text-decoration: none;
}

.entry-meta {
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.4;
}

.entry-title {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.35;
  transition: color 0.15s ease;
}

.entry-excerpt {
  max-width: 60ch;
  color: var(--text-secondary);
  font-size: 15.5px;
  line-height: 1.6;
}

@media (hover: hover) {
  .latest-link:hover,
  .entry:hover .entry-title {
    color: var(--signal-text);
  }
}

@media (max-width: 760px) {
  .latest {
    grid-template-columns: 1fr;
  }

  .latest-intro {
    max-width: none;
  }
}

@media (max-width: 640px) {
  .latest-link {
    display: inline-block;
    padding-block: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .latest-link,
  .entry-title {
    transition: none;
  }
}
</style>
