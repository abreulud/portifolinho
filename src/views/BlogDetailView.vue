<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import ArticleBody from '@/components/ArticleBody.vue'
import DetailHeader from '@/components/DetailHeader.vue'
import NotFound from '@/components/NotFound.vue'
import { getPostContent } from '@/content/posts'
import { useLocale } from '@/composables/useLocale'
import { usePageTitle } from '@/composables/usePageTitle'
import { formatShortDate } from '@/utils/formatDate'
import { readingMinutes } from '@/utils/readingTime'
import { renderMarkdownDocument } from '@/utils/renderMarkdown'

const route = useRoute()
const { locale, copy } = useLocale()

const post = computed(() =>
  copy.value.posts.items.find(
    (item) => item.slug === route.params.slug && item.hasDetails && !item.locked && !item.placeholder
  )
)

const markdown = computed(() =>
  post.value ? getPostContent(post.value.slug, locale.value) : null
)
const article = computed(() =>
  markdown.value ? renderMarkdownDocument(markdown.value) : null
)
const minutes = computed(() => (markdown.value ? readingMinutes(markdown.value) : 0))

const meta = computed(() => {
  if (!post.value) return []

  const items: string[] = []
  if (post.value.publishedAt) items.push(formatShortDate(post.value.publishedAt, locale.value))
  items.push(post.value.category)
  if (minutes.value) items.push(`${minutes.value} ${copy.value.posts.minutesRead}`)
  return items
})

usePageTitle(computed(() => post.value?.title ?? copy.value.posts.notFoundTitle))
</script>

<template>
  <main>
    <template v-if="post && article">
      <DetailHeader
        back-to="/blog"
        :back-label="copy.posts.backToBlog"
        :meta="meta"
        :title="post.title"
        :lead="post.excerpt"
      />

      <ArticleBody :html="article.html" :sections="article.sections" :minutes="minutes" />
    </template>

    <NotFound
      v-else
      :title="copy.posts.notFoundTitle"
      :text="copy.posts.notFoundText"
      back-to="/blog"
      :back-label="copy.posts.backToBlog"
    />
  </main>
</template>
