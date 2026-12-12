<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

import LockIcon from '@/components/LockIcon.vue'
import { useLocale } from '@/composables/useLocale'
import { vReveal } from '@/directives/reveal'
import type { Project } from '@/types/content'
import { formatShortDate } from '@/utils/formatDate'

const props = withDefaults(
  defineProps<{
    project: Project
    variant?: 'rail' | 'large' | 'row'
    headingLevel?: 'h2' | 'h3'
    revealDelay?: number
  }>(),
  {
    variant: 'rail',
    headingLevel: 'h3',
    revealDelay: 0
  }
)

const { locale, copy } = useLocale()
const isShaking = ref(false)

const isLink = computed(() => props.project.hasDetails && !props.project.locked)

function handleClick() {
  if (props.project.locked) isShaking.value = true
}
</script>

<template>
  <component
    :is="isLink ? RouterLink : 'article'"
    v-reveal="revealDelay"
    :to="isLink ? `/projetos/${project.slug}` : undefined"
    draggable="false"
    class="project-card"
    :class="[
      `project-card--${variant}`,
      { 'project-card--locked': project.locked, 'is-shaking': isShaking }
    ]"
    @click="handleClick"
    @animationend="isShaking = false"
  >
    <div class="cover">
      <img
        v-if="project.coverImage"
        :src="project.coverImage"
        alt=""
        loading="lazy"
        decoding="async"
        :style="project.coverPosition ? { objectPosition: project.coverPosition } : undefined"
      />
      <LockIcon v-else />
    </div>

    <div v-if="variant === 'rail'" class="body">
      <component :is="headingLevel" class="title">{{ project.title }}</component>
      <p class="text">{{ project.summary }}</p>
      <time v-if="project.publishedAt" class="meta rail-date" :datetime="project.publishedAt">
        {{ formatShortDate(project.publishedAt, locale) }}
      </time>
    </div>

    <div v-else class="body">
      <p class="meta">
        <template v-if="project.locked">
          <LockIcon /> {{ copy.projects.inProgressLabel }}
        </template>
        <time v-else-if="project.publishedAt" :datetime="project.publishedAt">
          {{ formatShortDate(project.publishedAt, locale) }}
        </time>
      </p>

      <component :is="headingLevel" class="title">{{ project.title }}</component>

      <p v-if="project.locked" class="text">
        {{ project.topics?.join(', ') }}. {{ copy.projects.comingSoon }}.
      </p>

      <template v-else-if="project.impact">
        <p class="text">
          <strong>{{ copy.projects.problemLabel }}:</strong> {{ project.impact.problem }}
        </p>
        <p class="text">
          <strong>{{ copy.projects.resultLabel }}:</strong> {{ project.impact.result }}
        </p>
      </template>
    </div>
  </component>
</template>

<style scoped>
.project-card {
  display: grid;
  overflow: hidden;
  color: inherit;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  text-decoration: none;
  /* o zoom do hover usa `scale`, separado do `transform` da revelação,
     para não herdar o atraso dela */
  transition:
    border-color 0.2s ease,
    scale 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0ms),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0ms);
}

/* a capa abre como cortina, da esquerda para a direita, logo depois do card */
.reveal .cover {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 1s cubic-bezier(0.65, 0, 0.35, 1) calc(var(--reveal-delay) + 150ms);
}

.reveal.is-visible .cover {
  clip-path: inset(0);
}

.project-card--rail {
  grid-template-columns: minmax(0, 42%) minmax(0, 1fr);
  min-height: 200px;
}

.project-card--large {
  grid-template-columns: minmax(0, 44%) minmax(0, 1fr);
}

.project-card--row {
  grid-template-columns: 280px minmax(0, 1fr);
}

.cover {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 100%;
  color: var(--signal-text);
  background: var(--signal-soft);
}

.cover img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover .lock-icon {
  width: 28px;
  height: 28px;
  stroke-width: 1.6;
}

.project-card--large .cover {
  min-height: 300px;
}

.project-card--row .cover {
  min-height: 200px;
}

.body {
  padding: 20px 22px;
}

.project-card--rail .body {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* a data fica sempre no pé do card, mesmo com frases de tamanhos diferentes */
.rail-date {
  margin-top: auto;
  padding-top: 10px;
}

.project-card--large .body {
  padding: 28px;
}

.meta {
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.4;
}

.meta .lock-icon {
  margin-right: 2px;
  vertical-align: -1px;
}

.title {
  margin: var(--space-2) 0 6px;
  font-size: 19px;
  transition: color 0.15s ease;
}

.project-card--rail .title {
  margin: 0;
  font-size: 18.5px;
  line-height: 1.25;
}

.project-card--large .title {
  font-size: 24px;
}

.text {
  color: var(--text-secondary);
  font-size: 15.5px;
  line-height: 1.6;
}

.text + .text {
  margin-top: 6px;
}

.text strong {
  color: var(--ink);
  font-weight: 600;
}

.project-card--locked {
  cursor: default;
}

@media (hover: hover) {
  a.project-card:hover {
    border-color: var(--border-strong);
    scale: 1.02;
  }

  /* dentro do trilho o zoom seria cortado pela área de rolagem */
  a.project-card--rail:hover {
    scale: none;
  }

  a.project-card:hover .title {
    color: var(--signal-text);
  }
}

@media (max-width: 760px) {
  .project-card--large,
  .project-card--row {
    grid-template-columns: 1fr;
  }

  .project-card--large .cover {
    min-height: 200px;
  }

  .project-card--row .cover {
    min-height: 180px;
  }
}

@media (max-width: 640px) {
  .project-card--rail {
    grid-template-columns: 1fr;
  }

  .project-card--rail .cover {
    min-height: 0;
    aspect-ratio: 16 / 9;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .title {
    transition: none;
  }

  a.project-card:hover {
    scale: none;
  }
}
</style>
