<template>
  <div v-if="visible" class="preloader" :class="{ exiting }" role="status" aria-busy="true" aria-hidden="true">
    <img src="/logo.svg" width="180" height="180" alt="">
    <div class="loader-line"><span :style="{width: `${progress}%`}"></span></div>
    <strong>{{ progress }}%</strong>
    <p>Swift Body Gain</p>
  </div>
</template>
<script setup lang="ts">
const visible = ref(true)
const exiting = ref(false)
const progress = ref(0)
onMounted(() => {
  document.documentElement.style.overflow='hidden'
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let start = performance.now()
  const duration = reduced ? 350 : 1450
  const tick = (now:number) => {
    progress.value = Math.min(100, Math.round(((now-start)/duration)*100))
    if (progress.value < 100) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  const finish=()=>setTimeout(()=>{
    exiting.value=true
    setTimeout(()=>{ visible.value=false; document.documentElement.style.overflow='' }, reduced ? 150 : 450)
  }, reduced ? 350 : 1450)
  if (document.readyState==='complete') finish()
  else window.addEventListener('load', finish, {once:true})
})
</script>
<style scoped>
.preloader{position:fixed;inset:0;z-index:9999;background:#0A0A0A;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:transform .45s cubic-bezier(.7,0,.2,1)}
.preloader img{width:180px;height:180px;object-fit:contain;animation:pulse 1s ease-in-out infinite alternate}
.loader-line{width:min(280px,70vw);height:5px;background:#1F1F23;margin-top:22px}.loader-line span{display:block;height:100%;background:linear-gradient(90deg,#E11D2E,#C6FF00);transition:width .08s}
.preloader strong{font-family:'Anton';font-size:18px;color:#C6FF00;margin-top:10px}.preloader p{font-family:'Anton';text-transform:uppercase;font-size:22px;margin:10px 0}.preloader.exiting{transform:translateY(-100%)}
@keyframes pulse{to{transform:scale(1.08)}}@media(prefers-reduced-motion:reduce){.preloader img{animation:none}}
</style>
