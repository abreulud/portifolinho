<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps<{
  title: string
  intro?: string
}>()

const TYPING_SPEED = 65

const typedText = ref('')
const isTyping = ref(false)
let timer: ReturnType<typeof setInterval> | undefined

function typeTitle() {
  clearInterval(timer)

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typedText.value = props.title
    return
  }

  typedText.value = ''
  isTyping.value = true

  timer = setInterval(() => {
    typedText.value = props.title.slice(0, typedText.value.length + 1)

    if (typedText.value === props.title) {
      clearInterval(timer)
      isTyping.value = false
    }
  }, TYPING_SPEED)
}

watch(() => props.title, typeTitle, { immediate: true })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <header class="page-header">
    <h1 class="page-title" :aria-label="title">
      <span aria-hidden="true">{{ typedText }}</span>
      <span
        class="cursor"
        :class="{ 'cursor--blinking': !isTyping }"
        aria-hidden="true"
      />
    </h1>
    <p v-if="intro" class="page-intro">{{ intro }}</p>
  </header>
</template>

<style scoped>
.page-header {
  padding-top: clamp(40px, 6vw, 76px);
}

.page-title {
  font-family: var(--font-mono);
  font-size: clamp(30px, 4.2vw, 42px);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.cursor {
  display: inline-block;
  width: 0.55em;
  height: 0.1em;
  margin-left: 0.08em;
  background: var(--signal);
}

/* pisca 4 vezes depois de digitar e fica parado */
.cursor--blinking {
  animation: blink 1.05s steps(1) 4;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

.page-intro {
  max-width: 66ch;
  margin-top: 14px;
  color: var(--text-secondary);
  font-size: 17.5px;
}

@media (prefers-reduced-motion: reduce) {
  .cursor--blinking {
    animation: none;
  }
}
</style>
