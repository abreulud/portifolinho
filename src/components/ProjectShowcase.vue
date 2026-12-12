<script setup lang="ts">
import { PhCaretLeft, PhCaretRight } from '@phosphor-icons/vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import ProjectCard from '@/components/ProjectCard.vue'
import SectionHeader from '@/components/SectionHeader.vue'
import { sortByIndex } from '@/content/projects'
import { useLocale } from '@/composables/useLocale'
import type { Project } from '@/types/content'

const props = defineProps<{
  projects: Project[]
  title: string
  linkTo: string
  linkLabel: string
}>()

const { copy } = useLocale()

// a home mostra só projetos prontos; o TCC travado aparece na página de projetos
const visibleProjects = computed(() =>
  sortByIndex(props.projects).filter((project) => !project.locked)
)

const GAP = 16

const track = ref<HTMLElement | null>(null)
const hasOverflow = ref(false)
const atStart = ref(true)
const atEnd = ref(false)
const isDragging = ref(false)

let resizeObserver: ResizeObserver | null = null

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function cardStep() {
  const card = track.value?.firstElementChild as HTMLElement | null
  return card ? card.getBoundingClientRect().width + GAP : 0
}

function update() {
  const el = track.value
  if (!el) return

  // scroll-padding em % mede a própria área de rolagem, então copio o padding real
  // para o encaixe parar alinhado com o conteúdo da página
  el.style.scrollPaddingInline = getComputedStyle(el).paddingLeft

  const max = el.scrollWidth - el.clientWidth
  hasOverflow.value = max > 8
  atStart.value = el.scrollLeft <= 2
  atEnd.value = el.scrollLeft >= max - 2
}

function scrollByCard(direction: 1 | -1) {
  track.value?.scrollBy({
    left: direction * cardStep(),
    behavior: reduceMotion() ? 'auto' : 'smooth'
  })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    scrollByCard(1)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    scrollByCard(-1)
  }
}

// Arrastar com o mouse. No toque, a rolagem nativa já faz isso sozinha.
let pressed = false
let dragged = false
let startX = 0
let startScroll = 0

function onPointerDown(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !hasOverflow.value || !track.value) return
  pressed = true
  dragged = false
  startX = event.clientX
  startScroll = track.value.scrollLeft
}

function onPointerMove(event: PointerEvent) {
  const el = track.value
  if (!pressed || !el) return

  const distance = event.clientX - startX
  if (!dragged && Math.abs(distance) > 6) {
    dragged = true
    isDragging.value = true
    el.setPointerCapture(event.pointerId)
  }
  if (dragged) el.scrollLeft = startScroll - distance
}

function onPointerUp() {
  const el = track.value
  if (!pressed || !el) return
  pressed = false
  if (!dragged) return

  isDragging.value = false
  const step = cardStep()
  el.scrollTo({
    left: Math.round(el.scrollLeft / step) * step,
    behavior: reduceMotion() ? 'auto' : 'smooth'
  })
}

// o clique que vem junto com o fim do arraste não deve abrir o projeto
function onClickCapture(event: MouseEvent) {
  if (!dragged) return
  event.preventDefault()
  event.stopPropagation()
  dragged = false
}

onMounted(() => {
  update()
  if (track.value) {
    resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(track.value)
  }
})

onBeforeUnmount(() => resizeObserver?.disconnect())
</script>

<template>
  <div>
    <SectionHeader :title="title" :link-to="linkTo" :link-label="linkLabel">
      <template v-if="hasOverflow" #actions>
        <div class="rail-nav">
          <button
            type="button"
            class="rail-btn"
            :aria-label="copy.projects.previousProjects"
            :disabled="atStart"
            @click="scrollByCard(-1)"
          >
            <PhCaretLeft :size="16" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="rail-btn"
            :aria-label="copy.projects.nextProjects"
            :disabled="atEnd"
            @click="scrollByCard(1)"
          >
            <PhCaretRight :size="16" aria-hidden="true" />
          </button>
        </div>
      </template>
    </SectionHeader>

    <div
      ref="track"
      class="rail"
      :class="{ 'has-overflow': hasOverflow, 'is-dragging': isDragging }"
      tabindex="0"
      role="region"
      :aria-label="title"
      @scroll.passive="update"
      @keydown="onKeydown"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @click.capture="onClickCapture"
      @dragstart.prevent
    >
      <ProjectCard
        v-for="(project, index) in visibleProjects"
        :key="project.slug"
        :project="project"
        variant="rail"
        :reveal-delay="Math.min(index, 2) * 90"
      />
    </div>
  </div>
</template>

<style scoped>
/* O trilho vai até as bordas da tela e o padding alinha o primeiro card com o
   conteúdo. Os próximos aparecem na margem, sem sombreado por cima. */
.rail {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 16px) / 2);
  gap: 16px;
  margin-inline: calc(50% - 50vw);
  /* 6px em cima e embaixo para o anel de foco não ser cortado */
  margin-block: -6px;
  padding: 6px calc(50vw - 50%);
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.rail::-webkit-scrollbar {
  display: none;
}

.rail > * {
  scroll-snap-align: start;
}

.rail.is-dragging {
  cursor: grabbing;
  scroll-snap-type: none;
  user-select: none;
}

.rail.is-dragging > * {
  pointer-events: none;
}

@media (hover: hover) and (pointer: fine) {
  .rail.has-overflow {
    cursor: grab;
  }
}

.rail-nav {
  display: flex;
  gap: 6px;
}

.rail-btn {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  color: var(--ink);
  background: none;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.rail-btn:disabled {
  opacity: 0.35;
}

@media (hover: hover) {
  .rail-btn:not(:disabled):hover {
    background: var(--surface);
    border-color: var(--ink);
  }
}

/* no celular um card ocupa quase a largura e o próximo aparece na borda */
@media (max-width: 760px) {
  .rail {
    grid-auto-columns: min(82%, 420px);
  }
}

/* no toque a pessoa desliza com o dedo, então as setas saem */
@media (max-width: 640px) {
  .rail-nav {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rail-btn {
    transition: none;
  }
}
</style>
