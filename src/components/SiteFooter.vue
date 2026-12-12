<script setup lang="ts">
import { useLocale } from '@/composables/useLocale'
import { profileLinks } from '@/i18n/messages'

const { copy } = useLocale()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-columns">
        <div>
          <h2 class="footer-heading">{{ copy.footer.title }}</h2>
          <p class="footer-text">{{ copy.footer.text }}</p>
        </div>

        <nav :aria-label="copy.footer.title">
          <ul class="footer-links">
            <li>
              <a :href="profileLinks.linkedin" target="_blank" rel="noopener noreferrer">
                LinkedIn <span class="link-detail">↗</span>
              </a>
            </li>
            <li>
              <a :href="profileLinks.github" target="_blank" rel="noopener noreferrer">
                GitHub <span class="link-detail">↗</span>
              </a>
            </li>
            <li>
              <a :href="copy.profile.resume.href" :download="copy.profile.resume.fileName">
                {{ copy.footer.resumeLabel }} <span class="link-detail">PDF ↓</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <p class="footer-copyright">© {{ year }} Ludmilla Abreu. {{ copy.footer.rights }}</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: clamp(72px, 8vw, 104px);
  border-top: 1px solid var(--border);
}

.footer-columns {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-6);
  padding-top: 40px;
}

.footer-heading {
  font-size: 18px;
}

.footer-text {
  max-width: 36ch;
  margin-top: var(--space-1);
  color: var(--text-secondary);
  font-size: 15px;
  line-height: 1.5;
}

.footer-links {
  list-style: none;
}

.footer-links a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  color: var(--text-secondary);
  font-size: 15px;
  text-decoration: none;
  transition: color 0.15s ease;
}

.link-detail {
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 12.5px;
}

.footer-copyright {
  padding-block: var(--space-7) 28px;
  color: var(--text-muted);
  font-size: 14px;
  text-align: center;
}

@media (hover: hover) {
  .footer-links a:hover,
  .footer-links a:hover .link-detail {
    color: var(--signal-text);
  }
}

@media (max-width: 640px) {
  .footer-columns {
    flex-direction: column;
  }

  .footer-links a {
    min-height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .footer-links a {
    transition: none;
  }
}
</style>
