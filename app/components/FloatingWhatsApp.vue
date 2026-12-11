<template>
  <a v-if="visible" :href="link" class="floating" target="_blank" rel="noopener noreferrer" aria-label="Chat with Eazy Fit on WhatsApp">WA</a>
</template>
<script setup lang="ts">
const visible=ref(false)
const config=useRuntimeConfig(), appConfig=useAppConfig()
const number=computed(()=>String(config.public.whatsappNumber||appConfig.whatsappNumber))
const text=computed(()=>String(config.public.whatsappDefaultMessage||appConfig.whatsappDefaultMessage))
const link=computed(()=>`https://wa.me/${number.value}?text=${encodeURIComponent(text.value)}`)
onMounted(()=>{const onScroll=()=>visible.value=window.scrollY>450;onScroll();window.addEventListener('scroll',onScroll,{passive:true})})
</script>
