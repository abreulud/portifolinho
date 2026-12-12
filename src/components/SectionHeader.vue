<script setup lang="ts">
defineProps<{
  title: string
  linkTo?: string
  linkLabel?: string
}>()
</script>

<template>
  <header class="section-header">
    <h2 class="section-title">{{ title }}</h2>

    <div v-if="(linkTo && linkLabel) || $slots.actions" class="section-side">
      <router-link v-if="linkTo && linkLabel" :to="linkTo" class="section-link">
        {{ linkLabel }}
      </router-link>
      <slot name="actions" />
    </div>
  </header>
</template>

<style scoped>
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-4);
  margin-bottom: 22px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border);
}

.section-title {
  font-size: 22px;
}

.section-side {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.section-link {
  color: var(--text-muted);
  font-size: 14.5px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.15s ease;
}

@media (hover: hover) {
  .section-link:hover {
    color: var(--signal-text);
  }
}

@media (max-width: 640px) {
  .section-header {
    align-items: center;
  }

  .section-link {
    padding-block: 10px;
  }
}
</style>
