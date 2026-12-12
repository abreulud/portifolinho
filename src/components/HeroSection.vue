<script setup lang="ts">
import { PhGithubLogo, PhLinkedinLogo } from '@phosphor-icons/vue'

import ScrambleName from '@/components/ScrambleName.vue'
import { useLocale } from '@/composables/useLocale'
import { profileLinks } from '@/i18n/messages'

const { copy } = useLocale()
</script>

<template>
  <section class="hero">
    <div class="hero-text">
      <ScrambleName text="Ludmilla Abreu" />

      <p class="role">
        {{ copy.profile.roleStart }}
        <strong>{{ copy.profile.webSecurity }}</strong>
        {{ copy.profile.roleConnector }}
        <strong>{{ copy.profile.backendDevelopment }}</strong>.
      </p>

      <p class="availability">
        <span class="availability-dot" aria-hidden="true" />
        {{ copy.profile.availability }}
      </p>

      <div class="actions">
        <a
          :href="copy.profile.resume.href"
          :download="copy.profile.resume.fileName"
          class="resume-btn"
        >
          {{ copy.profile.resume.label }}
        </a>

        <a
          :href="profileLinks.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-link"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <PhLinkedinLogo :size="20" aria-hidden="true" />
        </a>

        <a
          :href="profileLinks.github"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-link"
          aria-label="GitHub"
          title="GitHub"
        >
          <PhGithubLogo :size="20" aria-hidden="true" />
        </a>
      </div>
    </div>

    <div class="photo">
      <img
        src="/foto-perfil.webp"
        :alt="copy.accessibility.profilePhoto"
        width="960"
        height="960"
        fetchpriority="high"
      />
    </div>
  </section>
</template>

<style scoped>
/* a apresentação ocupa a primeira tela, então os projetos só aparecem ao rolar.
   o padding de baixo maior sobe o conteúdo um pouco acima do meio exato */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  gap: 56px;
  align-items: center;
  align-content: center;
  min-height: max(520px, calc(100svh - var(--header-height)));
  padding-block: clamp(24px, 4vw, 48px) clamp(24px, 7vh, 80px);
}

.role {
  max-width: 46ch;
  margin-top: 18px;
  color: var(--text-secondary);
  font-size: clamp(18px, 2vw, 20px);
  line-height: 1.5;
}

.role strong {
  color: var(--ink);
  font-weight: 600;
  white-space: nowrap;
}

.availability {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-4);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
}

.availability-dot {
  flex: none;
  width: 8px;
  height: 8px;
  background: var(--signal);
  border-radius: 50%;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 26px;
}

.resume-btn {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 10px 20px;
  color: var(--canvas);
  background: var(--ink);
  border-radius: var(--radius-pill);
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  transition: opacity 0.15s ease;
}

.icon-link {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: var(--ink);
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.resume-btn:active,
.icon-link:active {
  transform: translateY(1px);
}

@media (hover: hover) {
  .resume-btn:hover {
    opacity: 0.86;
  }

  .icon-link:hover {
    background: var(--surface);
    border-color: var(--ink);
  }
}

.photo {
  aspect-ratio: 1;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 50%;
}

/* recorte no rosto: a foto original mostra a mesa e o monitor */
.photo img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: 62% 34%;
  transform: scale(1.14);
  transform-origin: 62% 34%;
}

@media (max-width: 760px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  /* no celular a foto vem antes do nome, pequena, e o texto fica junto dos botões */
  .photo {
    order: -1;
    width: 112px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .resume-btn,
  .icon-link {
    transition: none;
  }
}
</style>
