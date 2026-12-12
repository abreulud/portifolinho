<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface Bit {
  x: number
  y: number
  vx: number
  vy: number
  age: number
  life: number
  value: '0' | '1'
  flipAt: number
  flipped: boolean
  highlighted: boolean
  size: number
}

const MAX_BITS = 140
const DISTANCE_PER_BIT = 18

const canvas = ref<HTMLCanvasElement | null>(null)

let context: CanvasRenderingContext2D | null = null
let bits: Bit[] = []
let lastPointer: { x: number; y: number } | null = null
let travelled = 0
let running = false

const canAnimate = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !document.hidden

function resize() {
  if (!canvas.value || !context) return
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  canvas.value.width = window.innerWidth * ratio
  canvas.value.height = window.innerHeight * ratio
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
}

function addBit(x: number, y: number, vx: number, vy: number) {
  if (bits.length >= MAX_BITS) bits.shift()

  bits.push({
    x,
    y,
    vx,
    vy,
    age: 0,
    life: 900 + Math.random() * 700,
    value: Math.random() < 0.5 ? '0' : '1',
    flipAt: 0.35 + Math.random() * 0.3,
    flipped: false,
    highlighted: Math.random() < 0.18,
    size: 10 + Math.random() * 4
  })
}

function draw() {
  const ctx = context
  if (!ctx) return

  const styles = getComputedStyle(document.documentElement)
  const muted = styles.getPropertyValue('--text-muted').trim()
  const signal = styles.getPropertyValue('--signal').trim()

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

  bits = bits.filter((bit) => {
    bit.age += 16
    bit.x += bit.vx
    bit.y += bit.vy
    bit.vy += 0.012
    bit.vx *= 0.98

    const progress = bit.age / bit.life
    if (progress >= 1) return false

    if (!bit.flipped && progress > bit.flipAt) {
      bit.value = bit.value === '0' ? '1' : '0'
      bit.flipped = true
    }

    const fade = progress < 0.1 ? progress / 0.1 : 1 - progress
    ctx.globalAlpha = fade * (bit.highlighted ? 0.9 : 0.6)
    ctx.fillStyle = bit.highlighted ? signal : muted
    ctx.font = `500 ${bit.size}px 'JetBrains Mono', monospace`
    ctx.fillText(bit.value, bit.x, bit.y)
    return true
  })

  ctx.globalAlpha = 1

  if (bits.length && !document.hidden) {
    requestAnimationFrame(draw)
  } else {
    running = false
  }
}

function start() {
  if (running) return
  running = true
  requestAnimationFrame(draw)
}

// Quanto mais rápido o mouse, mais bits saem.
function onMove(event: MouseEvent) {
  if (!canAnimate()) return

  if (lastPointer) {
    travelled += Math.hypot(event.clientX - lastPointer.x, event.clientY - lastPointer.y)

    while (travelled > DISTANCE_PER_BIT) {
      travelled -= DISTANCE_PER_BIT
      addBit(
        event.clientX + 10 + Math.random() * 6,
        event.clientY + 16 + Math.random() * 6,
        (Math.random() - 0.5) * 0.5,
        -0.15 - Math.random() * 0.25
      )
    }
  }

  lastPointer = { x: event.clientX, y: event.clientY }
  start()
}

onMounted(() => {
  context = canvas.value?.getContext('2d') ?? null
  resize()
  window.addEventListener('resize', resize)
  window.addEventListener('mousemove', onMove, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resize)
  window.removeEventListener('mousemove', onMove)
  bits = []
})
</script>

<template>
  <canvas ref="canvas" class="binary-trail" aria-hidden="true" />
</template>

<style scoped>
.binary-trail {
  position: fixed;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
