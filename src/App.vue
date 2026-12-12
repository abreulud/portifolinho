<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import SiteFooter from '@/components/SiteFooter.vue'
</script>

<template>
  <div class="app">
    <div class="container">
      <NavBar />
      <router-view />
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  overflow-x: clip;
}
</style>
