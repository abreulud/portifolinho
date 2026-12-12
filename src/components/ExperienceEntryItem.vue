<script setup lang="ts">
import { PhCaretDown } from '@phosphor-icons/vue'
import { computed } from 'vue'

import { useLocale } from '@/composables/useLocale'
import type { ExperienceEntry } from '@/types/content'

const props = defineProps<{
  entry: ExperienceEntry
  isOpen: boolean
}>()

defineEmits<{ toggle: [] }>()

const { copy } = useLocale()

const buttonId = computed(() => `experience-${props.entry.slug}`)
const panelId = computed(() => `experience-${props.entry.slug}-panel`)
</script>

<template>
  <article class="entry" :class="{ 'entry--open': isOpen }">
    <button
      :id="buttonId"
      type="button"
      class="entry-head"
      :aria-expanded="isOpen"
      :aria-controls="panelId"
      @click="$emit('toggle')"
    >
      <span class="entry-period">
        {{ entry.period }}
        <span class="entry-duration">{{ entry.duration }}</span>
      </span>

      <span>
        <span class="entry-role">{{ entry.role }}</span>
        <span class="entry-company">{{ entry.company }}</span>
      </span>

      <span class="entry-arrow" aria-hidden="true">
        <PhCaretDown :size="16" />
      </span>
    </button>

    <div :id="panelId" class="entry-body" role="region" :aria-labelledby="buttonId">
      <div class="entry-body-clip">
        <div class="entry-details">
          <p v-if="entry.location" class="entry-location">{{ entry.location }}</p>
          <p class="entry-description">{{ entry.description }}</p>

          <div v-if="entry.achievements?.length">
            <p class="entry-label">{{ copy.experience.achievementsLabel }}</p>
            <ul class="entry-achievements">
              <li v-for="item in entry.achievements" :key="item">{{ item }}</li>
            </ul>
          </div>

          <div>
            <p class="entry-label">{{ copy.experience.stackLabel }}</p>
            <ul class="entry-tags">
              <li v-for="skill in entry.skills" :key="skill">{{ skill }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.entry {
  border-bottom: 1px solid var(--border);
}

.entry-head {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr) 32px;
  gap: var(--space-4);
  align-items: center;
  width: 100%;
  padding-block: 20px;
  background: none;
  border: 0;
  text-align: left;
}

.entry-period,
.entry-location,
.entry-label {
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}

.entry-duration {
  display: block;
}

.entry-role {
  display: block;
  font-size: 18.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.35;
}

.entry-company {
  color: var(--text-muted);
  font-size: 15.5px;
}

.entry-arrow {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  color: var(--text-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-chip);
  transition: transform 0.25s ease, background-color 0.2s ease;
}

.entry--open .entry-arrow {
  transform: rotate(180deg);
}

.entry-body {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 0.3s ease, visibility 0s linear 0.3s;
}

.entry--open .entry-body {
  grid-template-rows: 1fr;
  visibility: visible;
  transition-delay: 0s;
}

.entry-body-clip {
  overflow: hidden;
}

.entry-details {
  display: grid;
  gap: 18px;
  padding: 0 0 var(--space-5) 166px;
}

.entry-description {
  max-width: 62ch;
  color: var(--text-secondary);
}

.entry-label {
  margin-bottom: 10px;
  font-size: 12.5px;
}

.entry-achievements {
  max-width: 62ch;
  padding-left: 1.2em;
  color: var(--text-secondary);
}

.entry-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
}

.entry-tags li {
  padding: 6px 9px;
  color: var(--text-secondary);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-tag);
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1;
}

@media (hover: hover) {
  .entry-head:hover .entry-arrow {
    background: var(--signal-soft);
  }
}

@media (max-width: 760px) {
  .entry-head {
    grid-template-columns: minmax(0, 1fr) 32px;
  }

  .entry-period {
    grid-column: 1 / -1;
    margin-bottom: -10px;
  }

  .entry-duration {
    display: inline;
  }

  .entry-duration::before {
    content: '· ';
  }

  .entry-details {
    padding-left: 0;
  }
}

@media (max-width: 640px) {
  .entry-head {
    grid-template-columns: minmax(0, 1fr) 44px;
  }

  .entry-arrow {
    width: 44px;
    height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .entry-arrow,
  .entry-body {
    transition: none;
  }
}
</style>
