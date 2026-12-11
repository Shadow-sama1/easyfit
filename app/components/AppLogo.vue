<template>
  <a href="/#home" class="logo" aria-label="Eazy Fit - go to home" @click.prevent="goHome">
    <img src="/logo.svg" width="92" height="44" alt="Eazy Fit logo">
  </a>
</template>
<script setup lang="ts">
const goHome = () => {
  history.pushState(null, '', '/#home')
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  window.dispatchEvent(new CustomEvent('close-mobile-menu'))
}
</script>
<style scoped>
.logo{display:flex;align-items:center;text-decoration:none}.logo img{height:44px;width:auto}
</style>
