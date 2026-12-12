<script setup lang="ts">
import BinaryCursorTrail from '@/components/BinaryCursorTrail.vue'
import HeroSection from '@/components/HeroSection.vue'
import LatestWriteups from '@/components/LatestWriteups.vue'
import ProjectShowcase from '@/components/ProjectShowcase.vue'
import { useLocale } from '@/composables/useLocale'

const { copy } = useLocale()
</script>

<template>
  <main>
    <BinaryCursorTrail />
    <HeroSection />

    <section class="home-section home-section--projects">
      <ProjectShowcase
        :projects="copy.projects.items"
        :title="copy.projects.sectionTitle"
        link-to="/projetos"
        :link-label="copy.projects.viewAllProjects"
      />
    </section>

    <section class="home-section home-section--writeups">
      <LatestWriteups :posts="copy.posts.items" />
    </section>
  </main>
</template>

<style scoped>
/* a apresentação já ocupa a primeira tela; um respiro curto basta para os
   projetos começarem logo abaixo da dobra */
.home-section--projects {
  margin-top: clamp(24px, 3vw, 40px);
}

/* mais respiro entre projetos e write-ups do que entre as outras seções */
.home-section--writeups {
  margin-top: clamp(104px, 13vw, 152px);
}
</style>
