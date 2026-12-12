<script setup lang="ts">
defineProps<{
  title: string
  text: string
  backTo: string
  backLabel: string
}>()
</script>

<template>
  <section class="not-found">
    <p class="not-found-code">404</p>
    <h1>{{ title }}</h1>
    <p class="not-found-text">{{ text }}</p>
    <router-link :to="backTo" class="not-found-link">← {{ backLabel }}</router-link>
  </section>
</template>

<style scoped>
.not-found {
  min-height: 52vh;
  padding-top: clamp(40px, 6vw, 76px);
}

.not-found-code {
  margin-bottom: var(--space-4);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 12.5px;
}

h1 {
  font-family: var(--font-mono);
  font-size: clamp(28px, 3.6vw, 38px);
  font-weight: 400;
  letter-spacing: -0.03em;
}

.not-found-text {
  max-width: 58ch;
  margin: 14px 0 26px;
  color: var(--text-secondary);
}

.not-found-link {
  color: var(--signal-text);
  font-weight: 600;
  text-underline-offset: 3px;
}
</style>
