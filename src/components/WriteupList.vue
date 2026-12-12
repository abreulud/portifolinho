<script setup lang="ts">
import { PhArrowRight } from '@phosphor-icons/vue'
import { ref } from 'vue'

import LockIcon from '@/components/LockIcon.vue'
import { getPostContent } from '@/content/posts'
import { useLocale } from '@/composables/useLocale'
import { vReveal } from '@/directives/reveal'
import type { Post } from '@/types/content'
import { formatShortDate } from '@/utils/formatDate'
import { readingMinutes } from '@/utils/readingTime'

defineProps<{ posts: Post[] }>()

const { locale, copy } = useLocale()
const shakingSlug = ref<string | null>(null)

function minutesFor(post: Post) {
  const content = getPostContent(post.slug, locale.value)
  return content ? readingMinutes(content) : null
}

function isReadable(post: Post) {
  return post.hasDetails && !post.locked && !post.placeholder
}
</script>

<template>
  <ul class="writeup-list">
    <li v-for="(post, index) in posts" :key="post.slug" v-reveal="index * 80">
      <router-link v-if="isReadable(post)" :to="`/blog/${post.slug}`" class="writeup">
        <span class="writeup-date">
          <time v-if="post.publishedAt" :datetime="post.publishedAt">
            {{ formatShortDate(post.publishedAt, locale) }}
          </time>
        </span>

        <span class="writeup-content">
          <span class="writeup-title">{{ post.title }}</span>
          <span class="writeup-excerpt">{{ post.excerpt }}</span>
          <span class="writeup-meta">
            {{ post.category }}
            <template v-if="minutesFor(post)">
              · {{ minutesFor(post) }} {{ copy.posts.minutesRead }}
            </template>
          </span>
        </span>

        <PhArrowRight class="writeup-arrow" :size="18" aria-hidden="true" />
      </router-link>

      <button
        v-else-if="post.locked"
        type="button"
        class="writeup writeup--muted"
        :class="{ 'is-shaking': shakingSlug === post.slug }"
        :aria-label="`${post.title}. ${copy.posts.inProgressLabel}.`"
        @click="shakingSlug = post.slug"
        @animationend="shakingSlug = null"
      >
        <span class="writeup-date"><LockIcon /> {{ copy.posts.inProgressLabel }}</span>
        <span class="writeup-content">
          <span class="writeup-title">{{ post.title }}</span>
          <span class="writeup-excerpt">{{ post.excerpt }}</span>
        </span>
      </button>

      <div v-else class="writeup writeup--muted">
        <span class="writeup-date">{{ copy.posts.placeholderLabel }}</span>
        <span class="writeup-content">
          <span class="writeup-title">{{ post.title }}</span>
          <span class="writeup-excerpt">{{ post.excerpt }}</span>
        </span>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.writeup-list {
  list-style: none;
}

.writeup {
  display: grid;
  grid-template-columns: 116px minmax(0, 1fr) 24px;
  gap: var(--space-2) var(--space-5);
  align-items: baseline;
  width: 100%;
  padding-block: 22px;
  color: inherit;
  background: none;
  border: 0;
  border-bottom: 1px solid var(--border);
  text-align: left;
  text-decoration: none;
}

.writeup-date,
.writeup-meta {
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.4;
}

.writeup-date .lock-icon {
  margin-right: 2px;
  vertical-align: -1px;
}

.writeup-content {
  display: grid;
  gap: 6px;
}

.writeup-title {
  font-size: 18.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.35;
  transition: color 0.15s ease;
}

.writeup-excerpt {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  max-width: 62ch;
  color: var(--text-secondary);
  font-size: 15.5px;
  line-height: 1.6;
}

.writeup-arrow {
  align-self: center;
  color: var(--text-muted);
  transition: transform 0.2s ease, color 0.2s ease;
}

.writeup--muted .writeup-title,
.writeup--muted .writeup-excerpt {
  color: var(--text-muted);
}

@media (hover: hover) {
  a.writeup:hover .writeup-title {
    color: var(--signal-text);
  }

  a.writeup:hover .writeup-arrow {
    color: var(--signal-text);
    transform: translateX(3px);
  }
}

@media (max-width: 640px) {
  .writeup {
    grid-template-columns: minmax(0, 1fr) 20px;
    gap: 6px var(--space-3);
  }

  .writeup-date {
    grid-column: 1 / -1;
  }

  .writeup-date:empty {
    display: none;
  }

  .writeup-excerpt {
    -webkit-line-clamp: 3;
  }
}

@media (prefers-reduced-motion: reduce) {
  .writeup-title,
  .writeup-arrow {
    transition: none;
  }
}
</style>
