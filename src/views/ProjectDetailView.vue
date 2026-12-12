<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import ArticleBody from '@/components/ArticleBody.vue'
import DetailHeader from '@/components/DetailHeader.vue'
import NotFound from '@/components/NotFound.vue'
import { getProjectContent } from '@/content/projects'
import { useLocale } from '@/composables/useLocale'
import { usePageTitle } from '@/composables/usePageTitle'
import { formatShortDate } from '@/utils/formatDate'
import { readingMinutes } from '@/utils/readingTime'
import { renderMarkdownDocument } from '@/utils/renderMarkdown'

const route = useRoute()
const { locale, copy } = useLocale()

const project = computed(() =>
  copy.value.projects.items.find(
    (item) => item.slug === route.params.slug && item.hasDetails && !item.locked
  )
)

const markdown = computed(() =>
  project.value ? getProjectContent(project.value.slug, locale.value) : null
)
const article = computed(() =>
  markdown.value ? renderMarkdownDocument(markdown.value) : null
)
const minutes = computed(() => (markdown.value ? readingMinutes(markdown.value) : 0))

const meta = computed(() => {
  const items: string[] = []
  if (project.value?.publishedAt) {
    items.push(formatShortDate(project.value.publishedAt, locale.value))
  }
  if (minutes.value) items.push(`${minutes.value} ${copy.value.posts.minutesRead}`)
  return items
})

const image = computed(() => project.value?.detailImage ?? project.value?.coverImage)
const imageAlt = computed(
  () => project.value?.detailImageAlt ?? project.value?.coverAlt ?? ''
)

// O vídeo só toca sozinho se a pessoa não pediu menos movimento; senão fica a imagem parada.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const video = ref<HTMLVideoElement | null>(null)

function playVideo() {
  if (!video.value || reduceMotion) return
  video.value.muted = true
  video.value.play().catch(() => {})
}

onMounted(playVideo)
watch(() => project.value?.detailVideo, playVideo, { flush: 'post' })

usePageTitle(computed(() => project.value?.title ?? copy.value.projects.notFoundTitle))
</script>

<template>
  <main>
    <template v-if="project && article">
      <DetailHeader
        back-to="/projetos"
        :back-label="copy.projects.backToProjects"
        :meta="meta"
        :title="project.title"
        :lead="project.impact?.result"
        :tags="project.topics"
      >
        <a
          v-if="project.repoUrl"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="button button--solid"
        >
          {{ copy.projects.sourceCode }} <span aria-hidden="true">↗</span>
        </a>
        <a
          v-if="project.demoUrl"
          :href="project.demoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="button"
        >
          {{ copy.projects.viewDemo }} <span aria-hidden="true">↗</span>
        </a>
      </DetailHeader>

      <figure v-if="image" class="detail-figure">
        <div class="detail-media">
          <video
            v-if="project.detailVideo && !reduceMotion"
            ref="video"
            :src="project.detailVideo"
            :poster="image"
            :aria-label="imageAlt"
            muted
            loop
            playsinline
            preload="auto"
          />
          <img v-else :src="image" :alt="imageAlt" decoding="async" />
        </div>
        <figcaption v-if="project.detailCaption">{{ project.detailCaption }}</figcaption>
      </figure>

      <ArticleBody :html="article.html" :sections="article.sections" :minutes="minutes" />
    </template>

    <NotFound
      v-else
      :title="copy.projects.notFoundTitle"
      :text="copy.projects.notFoundText"
      back-to="/projetos"
      :back-label="copy.projects.backToProjects"
    />
  </main>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 44px;
  padding: 10px var(--space-4);
  color: var(--ink);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-button);
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  transition: border-color 0.15s ease, opacity 0.15s ease;
}

.button--solid {
  color: var(--canvas);
  background: var(--ink);
  border-color: var(--ink);
}

.button:active {
  transform: translateY(1px);
}

@media (hover: hover) {
  .button:hover {
    border-color: var(--ink);
  }

  .button--solid:hover {
    opacity: 0.86;
  }
}

.detail-figure {
  margin-top: 36px;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
}

/* proporção fixa para a página não pular quando a imagem carrega */
.detail-media {
  aspect-ratio: 16 / 9;
}

.detail-media img,
.detail-media video {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

.detail-figure figcaption {
  padding: 12px var(--space-4);
  color: var(--text-muted);
  border-top: 1px solid var(--border);
  font-size: 13.5px;
}
</style>
