<script setup lang="ts">
import { onMounted } from 'vue'

import { useTextScramble } from '@/composables/useTextScramble'

const props = defineProps<{ text: string }>()

const { displayText, play } = useTextScramble(props.text, {
  revealDelayFrames: 4,
  frameInterval: 30
})

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function scramble() {
  if (!reduceMotion) play()
}

onMounted(() => setTimeout(scramble, 150))
</script>

<template>
  <h1 class="scramble-name" :aria-label="text" @mouseenter="scramble">
    <span aria-hidden="true">{{ displayText }}</span>
  </h1>
</template>

<style scoped>
.scramble-name {
  font-family: var(--font-mono);
  font-size: clamp(34px, 5vw, 50px);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.03em;
  white-space: nowrap;
  cursor: default;
}
</style>
