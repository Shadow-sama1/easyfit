<template>
  <header class="header" :class="{scrolled}">
    <div class="container-fit nav-inner">
      <AppLogo />
      <nav class="desktop-nav" aria-label="Primary navigation">
        <a v-for="item in links" :key="item.id" :href="`#${item.id}`" :class="{active:active===item.id}" @click.prevent="scrollTo(item.id)">{{ item.label }}</a>
      </nav>
      <a href="#pricing" class="btn join" @click.prevent="scrollTo('pricing')"><span>Join now</span></a>
      <button class="menu-toggle" :aria-expanded="open" aria-controls="mobile-menu" :aria-label="open?'Close menu':'Open menu'" @click="open=!open">
        <span/><span/><span/>
      </button>
    </div>
    <div v-if="open" id="mobile-menu" class="mobile-menu" role="dialog" aria-modal="true" aria-label="Mobile navigation" @click.self="open=false" @keydown="trapKeys">
      <nav aria-label="Mobile navigation">
        <a v-for="item in links" :key="item.id" :href="`#${item.id}`" @click.prevent="scrollTo(item.id); open=false">{{ item.label }}</a>
      </nav>
      <WhatsAppButton label="Join now" message="Hi Eazy Fit, I want to join. Please share membership details." />
    </div>
  </header>
</template>
<script setup lang="ts">
const links=[{id:'about',label:'About'}, {id:'programs',label:'Programs'}, {id:'timetable',label:'Timetable'}, {id:'pricing',label:'Pricing'}, {id:'faq',label:'FAQ'}, {id:'contact',label:'Contact'}]
const ids=['home','about','programs','timetable','pricing','transformations','faq','contact']
const active=useActiveSection(ids)
const open=ref(false), scrolled=ref(false)
const {lock,unlock}=useScrollLock()
const scrollTo=(id:string)=>{
  const el=document.getElementById(id)
  if(el) window.scrollTo({top:el.offsetTop-72, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
  history.pushState(null,'',`/#${id}`)
}
onMounted(()=>{
  const onScroll=()=>scrolled.value=window.scrollY>20
  onScroll(); window.addEventListener('scroll',onScroll,{passive:true})
  window.addEventListener('keydown',onEscape)
  window.addEventListener('close-mobile-menu',()=>open.value=false)
  onUnmounted(()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('keydown',onEscape);unlock()})
})
const onEscape=(e:KeyboardEvent)=>{if(e.key==='Escape') open.value=false}
watch(open, value=>{
  if(value){lock();nextTick(()=>document.querySelector<HTMLElement>('#mobile-menu a')?.focus())}
  else unlock()
})
const trapKeys=(e:KeyboardEvent)=>{
  if(e.key!=='Tab') return
  const items=[...document.querySelectorAll<HTMLElement>('#mobile-menu a,#mobile-menu button')]
  if(!items.length)return
  const first=items[0],last=items[items.length-1]
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
}
</script>
