<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { useLocale } from '@/composables/useLocale'
import type { ArticleSection } from '@/utils/renderMarkdown'

const props = defineProps<{
  html: string
  sections: ArticleSection[]
  minutes: number
}>()

const { copy } = useLocale()

const prose = ref<HTMLElement | null>(null)
const sideList = ref<HTMLElement | null>(null)

const activeIndex = ref(0)
const activeId = ref('')
const progress = ref(0)
const isListOpen = ref(false)
const isBarVisible = ref(false)
const marker = ref({ top: 0, height: 0 })

let frame = 0
let barsObserver: IntersectionObserver | null = null

const activeLabel = computed(() => {
  const section = props.sections[activeIndex.value]
  const subsection = section?.subsections.find((item) => item.id === activeId.value)
  return subsection?.label ?? section?.label ?? ''
})

const percent = computed(() => Math.round(progress.value * 100))
const isFinished = computed(() => progress.value >= 0.99)
const minutesLeft = computed(() => Math.ceil(props.minutes * (1 - progress.value)))

function topOf(id: string) {
  return document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
}

// Seção ativa: o último título que passou de 30% da altura da tela.
function update() {
  frame = 0
  if (!prose.value || !props.sections.length) return

  const line = window.innerHeight * 0.3
  const atPageEnd =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

  let index = 0
  props.sections.forEach((section, i) => {
    if (topOf(section.id) <= line) index = i
  })
  if (atPageEnd) index = props.sections.length - 1

  const section = props.sections[index]
  const passed = section.subsections.filter((item) => topOf(item.id) <= line)
  const subsection = atPageEnd ? section.subsections.at(-1) : passed.at(-1)

  activeIndex.value = index
  activeId.value = subsection?.id ?? section.id

  const box = prose.value.getBoundingClientRect()
  const readable = Math.max(1, box.height - window.innerHeight + line)
  progress.value = Math.min(1, Math.max(0, (line - box.top) / readable))

  // no celular a barra do topo só aparece enquanto o texto está sendo lido
  isBarVisible.value = box.top < 56 && box.bottom > window.innerHeight * 0.4
  if (!isBarVisible.value) isListOpen.value = false

  nextTick(moveMarker)
}

function moveMarker() {
  const link = sideList.value?.querySelector<HTMLElement>(`[data-id="${activeId.value}"]`)
  if (link) marker.value = { top: link.offsetTop, height: link.offsetHeight }
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(update)
}

function goTo(id: string) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth',
    block: 'start'
  })
  history.replaceState(null, '', `#${id}`)
  isListOpen.value = false
}

// Gráficos de barras começam vazios e enchem uma vez quando chegam na tela.
function setupBars() {
  barsObserver?.disconnect()
  const charts = prose.value?.querySelectorAll<HTMLElement>('.bars')
  if (!charts?.length) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  barsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-filled')
        barsObserver?.unobserve(entry.target)
      })
    },
    { threshold: 0.6 }
  )

  charts.forEach((chart) => {
    chart.classList.add('will-fill')
    barsObserver?.observe(chart)
  })
}

function closeOnEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') isListOpen.value = false
}

onMounted(() => {
  update()
  setupBars()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  window.addEventListener('keydown', closeOnEscape)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
  window.removeEventListener('keydown', closeOnEscape)
  cancelAnimationFrame(frame)
  barsObserver?.disconnect()
})

watch(
  () => props.html,
  () =>
    nextTick(() => {
      update()
      setupBars()
    })
)
</script>

<template>
  <div class="article-layout" :class="{ 'article-layout--no-toc': !sections.length }">
    <aside v-if="sections.length" class="toc" :aria-label="copy.article.onThisPage">
      <p class="toc-title">{{ copy.article.onThisPage }}</p>

      <ol ref="sideList" class="toc-list">
        <li
          v-for="(section, index) in sections"
          :key="section.id"
          :class="{ 'is-open': index === activeIndex }"
        >
          <a
            :href="`#${section.id}`"
            :data-id="section.id"
            :class="{ 'is-active': activeId === section.id }"
            :aria-current="activeId === section.id ? 'location' : undefined"
            @click.prevent="goTo(section.id)"
          >
            {{ section.label }}
          </a>

          <ol v-if="section.subsections.length">
            <li v-for="subsection in section.subsections" :key="subsection.id">
              <a
                :href="`#${subsection.id}`"
                :data-id="subsection.id"
                :class="{ 'is-active': activeId === subsection.id }"
                :aria-current="activeId === subsection.id ? 'location' : undefined"
                @click.prevent="goTo(subsection.id)"
              >
                {{ subsection.label }}
              </a>
            </li>
          </ol>
        </li>

        <span
          class="toc-marker"
          :style="{ top: `${marker.top}px`, height: `${marker.height}px` }"
          aria-hidden="true"
        />
      </ol>

      <p class="toc-progress">
        <template v-if="isFinished">{{ copy.article.finished }}</template>
        <template v-else>{{ percent }}% · {{ minutesLeft }} {{ copy.article.minutesLeft }}</template>
        <span class="progress-bar" aria-hidden="true">
          <span :style="{ width: `${percent}%` }" />
        </span>
      </p>
    </aside>

    <div class="article-main">
      <div v-if="sections.length" class="toc-bar" :class="{ 'is-visible': isBarVisible }">
        <button
          type="button"
          class="toc-bar-toggle"
          :aria-expanded="isListOpen"
          aria-controls="toc-bar-list"
          @click="isListOpen = !isListOpen"
        >
          <span>{{ activeLabel }}</span>
          <span class="toc-bar-percent">{{ isFinished ? copy.article.end : `${percent}%` }}</span>
        </button>

        <ol v-show="isListOpen" id="toc-bar-list" class="toc-bar-list">
          <template v-for="section in sections" :key="section.id">
            <li>
              <a
                :href="`#${section.id}`"
                :class="{ 'is-active': activeId === section.id }"
                @click.prevent="goTo(section.id)"
              >
                {{ section.label }}
              </a>
            </li>
            <li v-for="subsection in section.subsections" :key="subsection.id" class="is-sub">
              <a
                :href="`#${subsection.id}`"
                :class="{ 'is-active': activeId === subsection.id }"
                @click.prevent="goTo(subsection.id)"
              >
                {{ subsection.label }}
              </a>
            </li>
          </template>
        </ol>

        <span class="progress-bar" aria-hidden="true">
          <span :style="{ width: `${percent}%` }" />
        </span>
      </div>

      <!-- No celular o índice fica numa linha só, e abre quando a pessoa quiser. -->
      <details v-if="sections.length" class="toc-inline">
        <summary>
          {{ copy.article.onThisPage }}
          <span class="toc-inline-count">{{ sections.length }} {{ copy.article.sections }}</span>
        </summary>
        <ol>
          <li v-for="section in sections" :key="section.id">
            <a :href="`#${section.id}`" @click.prevent="goTo(section.id)">{{ section.label }}</a>
          </li>
        </ol>
      </details>

      <article ref="prose" class="prose" v-html="html" />
    </div>
  </div>
</template>

<style scoped>
.article-layout {
  display: grid;
  grid-template-columns: 196px minmax(0, 1fr);
  column-gap: clamp(64px, 8vw, 112px);
  align-items: start;
  margin-top: var(--space-7);
}

.article-layout--no-toc {
  grid-template-columns: minmax(0, 1fr);
}

.toc {
  position: sticky;
  top: 28px;
  max-height: calc(100vh - 56px);
  overflow: auto;
  padding-bottom: var(--space-2);
}

.toc-title {
  margin-bottom: 14px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
}

.toc-list,
.toc-list ol,
.toc-bar-list {
  list-style: none;
}

.toc-list {
  position: relative;
  border-left: 1px solid var(--border);
}

.toc-list a {
  display: block;
  padding: 6px 0 6px 14px;
  color: var(--text-muted);
  font-size: 13.5px;
  line-height: 1.4;
  text-decoration: none;
  transition: color 0.15s ease;
}

.toc-list ol {
  display: none;
}

.toc-list li.is-open > ol {
  display: block;
}

.toc-list ol a {
  padding-left: 26px;
}

.toc-list a.is-active {
  color: var(--ink);
  font-weight: 600;
}

.toc-marker {
  position: absolute;
  left: -1px;
  width: 2px;
  background: var(--signal);
  border-radius: 2px;
  transition: top 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.25s ease;
}

.toc-progress {
  margin-top: 18px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
}

.progress-bar {
  display: block;
  height: 2px;
  margin-top: var(--space-2);
  overflow: hidden;
  background: var(--border);
  border-radius: 2px;
}

.progress-bar span {
  display: block;
  height: 100%;
  background: var(--signal);
}

.toc-bar,
.toc-inline {
  display: none;
}

.prose {
  max-width: 68ch;
  color: var(--text-secondary);
  font-size: 17px;
  line-height: 1.75;
}

.prose :deep(> *:first-child) {
  margin-top: 0;
}

.prose :deep(h2) {
  margin: 2.2em 0 0.6em;
  color: var(--ink);
  font-size: 24px;
  scroll-margin-top: 28px;
}

.prose :deep(h3) {
  margin: 1.8em 0 0.5em;
  color: var(--ink);
  font-size: 19px;
  scroll-margin-top: 28px;
}

.prose :deep(h4) {
  margin: 1.4em 0 0.4em;
  color: var(--ink);
  font-size: 16.5px;
}

.prose :deep(p),
.prose :deep(ul),
.prose :deep(ol) {
  margin: 0 0 1.1em;
}

.prose :deep(ul),
.prose :deep(ol) {
  padding-left: 1.4em;
}

.prose :deep(li) {
  margin: 0.3em 0;
}

.prose :deep(li::marker) {
  color: var(--text-muted);
}

.prose :deep(strong) {
  color: var(--ink);
  font-weight: 600;
}

.prose :deep(a) {
  color: var(--signal-text);
  text-underline-offset: 3px;
}

.prose :deep(code) {
  padding: 1px 5px;
  color: var(--ink);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 5px;
  font-family: var(--font-mono);
  font-size: 0.86em;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.prose :deep(pre) {
  margin: 0 0 1.2em;
  padding: var(--space-4) 18px;
  overflow-x: auto;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-button);
  line-height: 1.6;
}

.prose :deep(pre code) {
  padding: 0;
  background: none;
  border: 0;
  overflow-wrap: normal;
}

.prose :deep(img) {
  display: block;
  height: auto;
  margin: var(--space-2) 0;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius-button);
}

.prose :deep(blockquote) {
  margin: 0 0 1.2em;
  padding: 4px 0 4px var(--space-4);
  color: var(--text-muted);
  border-left: 3px solid var(--signal);
}

.prose :deep(table) {
  display: block;
  overflow-x: auto;
  border-collapse: collapse;
  font-size: 15px;
}

.prose :deep(th),
.prose :deep(td) {
  padding: var(--space-2) 10px;
  border-bottom: 1px solid var(--border);
  text-align: left;
}

.prose :deep(hr) {
  margin: 2.4em 0;
  border: 0;
  border-top: 1px solid var(--border);
}

/* Figuras escritas em HTML dentro dos .md: tabelas, diagrama de arquitetura e barras */
.prose :deep(.tblwrap) {
  margin: 6px 0 18px;
  overflow-x: auto;
}

.prose :deep(.tblwrap table) {
  display: table;
  width: 100%;
}

.prose :deep(th) {
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 600;
}

.prose :deep(td) {
  vertical-align: top;
}

.prose :deep(table.num td:first-child) {
  white-space: nowrap;
}

.prose :deep(table.num td:not(:first-child)),
.prose :deep(table.num th:not(:first-child)) {
  text-align: right;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.prose :deep(.src) {
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 500;
}

.prose :deep(.arch) {
  margin: 8px 0 26px;
  padding: 20px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  container-type: inline-size;
}

.prose :deep(.arch-grid) {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(104px, 1.1fr) minmax(0, 1fr);
  grid-template-areas:
    'l1 . l2'
    'a1 . a2'
    't1 . t2'
    'p1 tun p2';
}

.prose :deep(.arch .vm) {
  border: 1px dashed var(--border-strong);
  border-radius: 12px;
}

.prose :deep(.arch .vm1) {
  grid-area: l1-start / l1-start / p1-end / p1-end;
}

.prose :deep(.arch .vm2) {
  grid-area: l2-start / l2-start / p2-end / p2-end;
}

.prose :deep(.arch .vm-l) {
  padding: 10px 14px 8px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1.2;
}

.prose :deep(.arch .l1) { grid-area: l1; }
.prose :deep(.arch .l2) { grid-area: l2; }
.prose :deep(.arch .a1) { grid-area: a1; }
.prose :deep(.arch .a2) { grid-area: a2; }
.prose :deep(.arch .t1) { grid-area: t1; }
.prose :deep(.arch .t2) { grid-area: t2; }
.prose :deep(.arch .p1) { grid-area: p1; }
.prose :deep(.arch .p2) { grid-area: p2; }

.prose :deep(.arch .node) {
  display: grid;
  gap: 1px;
  margin: 0 12px;
  padding: 9px 10px;
  background: var(--canvas);
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  font-size: 13.5px;
  line-height: 1.3;
  text-align: center;
}

.prose :deep(.arch .p1),
.prose :deep(.arch .p2) {
  margin-bottom: 12px;
}

.prose :deep(.arch .node b) {
  color: var(--ink);
}

.prose :deep(.arch .node span) {
  color: var(--text-muted);
  font-size: 12.5px;
}

.prose :deep(.arch .node.proxy) {
  border-color: var(--signal);
}

.prose :deep(.arch .vlink) {
  display: grid;
  place-items: center;
  height: 40px;
  color: var(--text-muted);
  /* linha tracejada vertical com uma faixa da cor do fundo atrás do texto */
  background:
    linear-gradient(var(--surface), var(--surface)) center / 100% 1.4em no-repeat,
    repeating-linear-gradient(var(--border-strong) 0 4px, transparent 4px 8px) center / 1px 100%
      no-repeat;
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1;
}

.prose :deep(.arch .tunnel) {
  grid-area: tun;
  align-self: center;
  display: grid;
  justify-items: center;
  gap: 6px;
  margin: 0 -12px 12px;
  color: var(--signal-text);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1.3;
  text-align: center;
}

.prose :deep(.arch .tunnel i) {
  display: block;
  width: 100%;
  height: 3px;
  background: var(--signal);
  border-radius: 2px;
}

.prose :deep(.arch .tunnel small) {
  color: var(--text-muted);
  font: inherit;
}

.prose :deep(.arch-ca) {
  max-width: 420px;
  margin: 16px auto 0;
  padding: 10px 14px;
  border: 1px dashed var(--border-strong);
  border-radius: 10px;
  font-size: 13.5px;
  line-height: 1.4;
  text-align: center;
}

.prose :deep(.arch-ca b) {
  display: block;
  color: var(--ink);
}

.prose :deep(.arch-ca span) {
  color: var(--text-muted);
}

/* diagrama estreito: as duas máquinas ficam uma embaixo da outra */
@container (max-width: 440px) {
  .prose :deep(.arch-grid) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'l1' 'a1' 't1' 'p1' 'tun' 'l2' 'p2' 't2' 'a2';
  }

  .prose :deep(.arch .vm2) {
    grid-area: l2-start / l2-start / a2-end / a2-end;
  }

  .prose :deep(.arch .tunnel) {
    grid-template-columns: auto 3px auto;
    align-items: center;
    justify-content: center;
    column-gap: 12px;
    margin: 0;
    padding: 14px 0;
  }

  .prose :deep(.arch .tunnel i) {
    grid-column: 2;
    grid-row: 1 / 3;
    width: 3px;
    height: 56px;
  }

  .prose :deep(.arch .tunnel span) {
    grid-column: 1;
    text-align: right;
  }

  .prose :deep(.arch .tunnel small) {
    grid-column: 3;
    grid-row: 1 / 3;
    text-align: left;
  }

  .prose :deep(.arch .p2) {
    margin-bottom: 0;
  }

  .prose :deep(.arch .a2) {
    margin-bottom: 12px;
  }
}

.prose :deep(.bars) {
  display: grid;
  gap: 8px;
  margin: 8px 0 14px;
}

.prose :deep(.bars figcaption) {
  margin: 0 0 4px;
}

.prose :deep(.bar-row) {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr) 76px;
  align-items: center;
  gap: 12px;
  font-size: 14.5px;
}

.prose :deep(.bar-row .bl) {
  color: var(--text-secondary);
  white-space: nowrap;
}

.prose :deep(.bar-row .bt) {
  height: 14px;
  overflow: hidden;
  background: color-mix(in srgb, var(--border) 60%, transparent);
  border-radius: 4px;
}

.prose :deep(.bar-row .bt i) {
  display: block;
  height: 100%;
  background: var(--text-muted);
  border-radius: 0 4px 4px 0;
  opacity: 0.55;
}

.prose :deep(.bar-row.is-pqc .bt i) {
  background: var(--signal);
  opacity: 1;
}

.prose :deep(.bar-row.is-pqc .bl) {
  color: var(--ink);
  font-weight: 600;
}

.prose :deep(.bar-row .bv) {
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  text-align: right;
  white-space: nowrap;
}

/* barras enchendo: clip-path em vez de largura para o canto arredondado não deformar */
.prose :deep(.bars.will-fill .bt i) {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.prose :deep(.bars.will-fill .bar-row:nth-of-type(2) .bt i) {
  transition-delay: 0.12s;
}

.prose :deep(.bars.will-fill .bar-row:nth-of-type(3) .bt i) {
  transition-delay: 0.24s;
}

.prose :deep(.bars.is-filled .bt i) {
  clip-path: inset(0);
}

.prose :deep(.credit) {
  margin-top: 2em;
  padding-top: 14px;
  color: var(--text-muted);
  border-top: 1px solid var(--border);
  font-size: 14px;
}

@media (hover: hover) {
  .toc-list a:hover {
    color: var(--ink);
  }
}

@media (max-width: 960px) {
  .article-layout {
    grid-template-columns: minmax(0, 1fr);
    margin-top: 28px;
  }

  .toc {
    display: none;
  }

  .toc-bar {
    position: fixed;
    top: 0;
    right: 0;
    left: 0;
    z-index: 20;
    display: block;
    padding: calc(6px + env(safe-area-inset-top, 0px)) var(--gutter) 0;
    background: color-mix(in srgb, var(--canvas) 95%, transparent);
    border-bottom: 1px solid var(--border);
    backdrop-filter: blur(8px);
    transform: translateY(-110%);
    visibility: hidden;
    transition: transform 0.25s ease, visibility 0s linear 0.25s;
  }

  .toc-bar.is-visible {
    transform: none;
    visibility: visible;
    transition: transform 0.25s ease;
  }

  .toc-bar-toggle {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
    width: 100%;
    min-height: 44px;
    padding: 4px 0 8px;
    background: none;
    border: 0;
    font-size: 14.5px;
    font-weight: 600;
    text-align: left;
  }

  .toc-bar-percent {
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;
  }

  .toc-bar-percent::after,
  .toc-inline-count::after {
    content: '';
    display: inline-block;
    width: 7px;
    height: 7px;
    margin-left: 10px;
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    transform: translateY(-3px) rotate(45deg);
    transition: transform 0.2s ease;
  }

  .toc-bar-toggle[aria-expanded='true'] .toc-bar-percent::after,
  .toc-inline[open] .toc-inline-count::after {
    transform: translateY(1px) rotate(-135deg);
  }

  .toc-bar-list {
    max-height: 55vh;
    overflow: auto;
    padding: 6px 0 12px;
  }

  .toc-bar-list a {
    display: block;
    padding: 12px 0;
    color: var(--text-secondary);
    font-size: 15px;
    text-decoration: none;
  }

  .toc-bar-list .is-sub a {
    padding-left: var(--space-4);
    font-size: 14px;
  }

  .toc-bar-list a.is-active {
    color: var(--signal-text);
    font-weight: 600;
  }

  .toc-bar .progress-bar {
    margin: 0 calc(-1 * var(--gutter));
    border-radius: 0;
  }

  .toc-inline {
    display: block;
    margin-bottom: 28px;
    border-block: 1px solid var(--border);
  }

  .toc-inline summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
    min-height: 48px;
    cursor: pointer;
    list-style: none;
    font-size: 15px;
    font-weight: 600;
  }

  .toc-inline summary::-webkit-details-marker {
    display: none;
  }

  .toc-inline-count {
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
  }

  .toc-inline ol {
    padding: 0 0 10px;
    list-style: none;
  }

  .toc-inline a {
    display: block;
    padding-block: 12px;
    color: var(--text-secondary);
    font-size: 15.5px;
    line-height: 1.35;
    text-decoration: none;
  }

  .prose :deep(h2),
  .prose :deep(h3) {
    scroll-margin-top: 72px;
  }
}

@media (max-width: 640px) {
  .prose :deep(.arch) {
    padding: 14px;
  }

  .prose :deep(.bar-row) {
    grid-template-columns: 72px minmax(0, 1fr) 68px;
    gap: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .toc-list a,
  .toc-marker,
  .toc-bar,
  .toc-bar.is-visible {
    transition: none;
  }
}
</style>
