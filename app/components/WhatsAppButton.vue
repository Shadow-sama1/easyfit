<template>
  <a :href="link" class="btn" target="_blank" rel="noopener noreferrer"><span>{{ label }}</span></a>
</template>
<script setup lang="ts">
const props = withDefaults(defineProps<{ label?: string; message?: string }>(), { label:'Swiftly Get Fit' })
const config = useRuntimeConfig()
const appConfig = useAppConfig()
const number = computed(() => String(config.public.whatsappNumber || appConfig.whatsappNumber))
const text = computed(() => props.message || String(config.public.whatsappDefaultMessage || appConfig.whatsappDefaultMessage))
const link = computed(() => `https://wa.me/${number.value}?text=${encodeURIComponent(text.value)}`)
</script>
