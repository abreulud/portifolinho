<script setup lang="ts">
import { HalfMoon, SunLight } from '@iconoir/vue'
import { useRoute } from 'vue-router'

import { useLocale } from '@/composables/useLocale'
import { useTheme } from '@/composables/useTheme'
import {
  availableLocales,
  localeNames,
  navigationItems
} from '@/i18n/messages'

const route = useRoute()
const { locale, copy, setLocale } = useLocale()
const { theme, toggleTheme } = useTheme()

function isCurrent(path: string) {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>

<template>
  <header class="site-header">
    <router-link to="/" class="logo" :aria-label="copy.accessibility.homeLink">
      <span class="logo-prompt">~/</span>lud<span class="logo-cursor" aria-hidden="true" />
    </router-link>

    <nav class="nav-links" :aria-label="copy.accessibility.mainNavigation">
      <router-link
        v-for="link in navigationItems"
        :key="link.path"
        :to="link.path"
        class="nav-link"
        :class="{ 'nav-link--current': isCurrent(link.path) }"
        :aria-current="isCurrent(link.path) ? 'page' : undefined"
      >
        {{ copy.navigation[link.key] }}
      </router-link>
    </nav>

    <div class="tools">
      <div
        class="locale-switch"
        role="group"
        :aria-label="copy.accessibility.languageSelector"
      >
        <button
          v-for="option in availableLocales"
          :key="option"
          type="button"
          class="locale-option"
          :lang="option"
          :aria-label="localeNames[option]"
          :aria-pressed="locale === option"
          :title="localeNames[option]"
          @click="setLocale(option)"
        >
          {{ option.toUpperCase() }}
        </button>
      </div>

      <button
        type="button"
        class="theme-btn"
        :aria-label="
          theme === 'dark'
            ? copy.accessibility.switchToLightTheme
            : copy.accessibility.switchToDarkTheme
        "
        :title="
          theme === 'dark'
            ? copy.accessibility.switchToLightTheme
            : copy.accessibility.switchToDarkTheme
        "
        @click="toggleTheme"
      >
        <SunLight v-if="theme === 'dark'" class="theme-icon" aria-hidden="true" />
        <HalfMoon v-else class="theme-icon" aria-hidden="true" />
      </button>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  display: flex;
  align-items: center;
  gap: var(--space-4) 22px;
  padding-block: 20px;
}

.logo {
  margin-right: auto;
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  text-decoration: none;
  white-space: nowrap;
}

.logo-prompt {
  color: var(--signal-text);
}

/* cursor parado: o motivo de terminal sem animação em loop */
.logo-cursor {
  display: inline-block;
  width: 0.55em;
  height: 0.1em;
  margin-left: 0.08em;
  background: var(--signal);
}

.nav-links {
  display: flex;
  gap: 22px;
}

.nav-link {
  padding-block: 6px;
  color: var(--text-muted);
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.nav-link--current {
  color: var(--ink);
  box-shadow: inset 0 -2px var(--signal);
}

.tools {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

.locale-switch {
  display: flex;
  gap: 2px;
}

.locale-option {
  min-width: 32px;
  min-height: 32px;
  padding: 6px 7px;
  color: var(--text-muted);
  background: none;
  border: 0;
  border-radius: var(--radius-tag);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.locale-option[aria-pressed='true'] {
  color: var(--ink);
  background: var(--signal-soft);
  font-weight: 700;
}

.theme-btn {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  margin-left: 6px;
  color: var(--text-secondary);
  background: none;
  border: 1px solid var(--border);
  border-radius: var(--radius-chip);
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.theme-icon {
  width: 16px;
  height: 16px;
  stroke-width: 1.7;
}

.locale-option:active,
.theme-btn:active {
  transform: translateY(1px);
}

@media (hover: hover) {
  .nav-link:hover {
    color: var(--ink);
  }

  .locale-option:hover {
    color: var(--ink);
    background: var(--signal-soft);
  }

  .theme-btn:hover {
    background: var(--signal-soft);
    border-color: var(--border-strong);
  }
}

@media (max-width: 640px) {
  .site-header {
    flex-wrap: wrap;
    row-gap: var(--space-1);
    padding-block: var(--space-3) 0;
  }

  .logo {
    padding-block: 13px;
  }

  .nav-links {
    order: 3;
    width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .nav-link {
    padding-block: 15px;
  }

  .locale-option {
    min-width: 44px;
    min-height: 44px;
  }

  .theme-btn {
    width: 44px;
    height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav-link,
  .locale-option,
  .theme-btn {
    transition: none;
  }
}
</style>
