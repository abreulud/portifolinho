<script setup lang="ts">
defineProps<{
  backTo: string
  backLabel: string
  meta: string[]
  title: string
  lead?: string
  tags?: string[]
}>()
</script>

<template>
  <header class="detail-header">
    <router-link :to="backTo" class="back-link">← {{ backLabel }}</router-link>

    <p v-if="meta.length" class="detail-meta">{{ meta.join(' · ') }}</p>
    <h1 class="detail-title">{{ title }}</h1>
    <p v-if="lead" class="detail-lead">{{ lead }}</p>

    <ul v-if="tags?.length" class="detail-tags">
      <li v-for="tag in tags" :key="tag">{{ tag }}</li>
    </ul>

    <div v-if="$slots.default" class="detail-actions">
      <slot />
    </div>
  </header>
</template>

<style scoped>
.detail-header {
  padding-top: clamp(40px, 6vw, 76px);
}

.back-link {
  display: inline-flex;
  margin-bottom: 28px;
  color: var(--text-muted);
  font-size: 14.5px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.15s ease;
}

.detail-meta {
  margin-bottom: var(--space-4);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.4;
}

.detail-title {
  max-width: 24ch;
  font-family: var(--font-mono);
  font-size: clamp(28px, 3.6vw, 38px);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.detail-lead {
  max-width: 58ch;
  margin-top: 14px;
  color: var(--text-secondary);
  font-size: 17.5px;
}

.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 18px;
  list-style: none;
}

.detail-tags li {
  padding: 6px 9px;
  color: var(--text-secondary);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-tag);
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: 1.3;
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}

@media (hover: hover) {
  .back-link:hover {
    color: var(--signal-text);
  }
}

@media (max-width: 640px) {
  .back-link {
    margin-bottom: var(--space-3);
    padding-block: var(--space-3);
  }
}
</style>
