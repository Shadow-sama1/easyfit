<script setup lang="ts">
import { site } from '~/data/site'
import { programs } from '~/data/programs'
import { plans } from '~/data/pricing'
import { timetable } from '~/data/timetable'
import { faqs } from '~/data/faq'

const config=useRuntimeConfig()
const activeDay=ref<keyof typeof timetable>('Mon')
const days=Object.keys(timetable) as Array<keyof typeof timetable>
const openFaq=ref<number|null>(0)
useScrollReveal(); useCounter()

const form=reactive({name:'',phone:'',goal:'',message:'',website:''})
const sending=ref(false), success=ref(''), error=ref('')
const submit=async()=>{
  sending.value=true; success.value=''; error.value=''
  try {
    await $fetch('/api/lead',{method:'POST',body:form})
    success.value='Thanks — your enquiry is in. Our team will contact you shortly.'
    Object.assign(form,{name:'',phone:'',goal:'',message:'',website:''})
  } catch(e:any){error.value=e?.data?.statusMessage||e?.message||'Could not send your enquiry. Please try WhatsApp.'}
  finally{sending.value=false}
}
const scrollPricing=()=>document.getElementById('pricing')?.scrollIntoView({ behavior:'smooth' })

useSeoMeta({
  title:'Eazy Fit | Swift Body Gain: Gym, Personal Training & Fitness Programs',
  description:'Eazy Fit is a bold Lagos gym and personal training studio for muscle gain, fat loss, conditioning and nutrition coaching.',
  ogTitle:'Eazy Fit | Swift Body Gain',
  ogDescription:site.description,
  ogImage:'https://eazyfit.example/og-image.svg',
  ogType:'website',
  ogUrl:config.public.siteUrl,
  twitterCard:'summary_large_image',
  robots:'index, follow',
  author:'Eazy Fit'
})
useHead({
  link:[
    {rel:'canonical',href:config.public.siteUrl},
    {rel:'icon',type:'image/svg+xml',href:'/favicon.svg'},
    {rel:'manifest',href:'/site.webmanifest'},
    {rel:'apple-touch-icon',href:'/favicon.svg'}
  ],
  script:[{type:'application/ld+json',innerHTML:JSON.stringify([
    {'@context':'https://schema.org','@type':'ExerciseGym',name:site.name,slogan:site.slogan,url:config.public.siteUrl,logo:`${config.public.siteUrl}/logo.svg`,telephone:site.phone,address:{'@type':'PostalAddress',streetAddress:'12 Fitness Avenue',addressLocality:'Lagos',addressCountry:'NG'},openingHours:['Mo-Fr 05:30-22:00','Sa-Su 07:00-20:00'],priceRange:'₦₦',sameAs:[site.socials.instagram,site.socials.facebook,site.socials.tiktok]},
    {'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqs.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))},
    {'@context':'https://schema.org','@type':'WebSite',name:site.name,url:config.public.siteUrl}
  ])}]
})
</script>

<template>
  <a href="#main-content" class="skip-link">Skip to content</a>
  <AppHeader />
  <main id="main-content">
    <section id="home" class="hero">
      <NuxtImg src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=85" alt="Athlete training with strength equipment at Eazy Fit" width="1920" height="1080" class="hero-img" fetchpriority="high" />
      <div class="hero-overlay"/>
      <div class="container-fit hero-content">
        <p class="eyebrow">Lagos' high-performance gym</p>
        <h1><span>Swift</span><br/><span class="outline">Body Gain</span></h1>
        <p class="hero-copy">{{ site.description }}</p>
        <div class="hero-actions"><WhatsAppButton /><a href="#pricing" class="btn btn-outline" @click.prevent="scrollPricing"><span>View Plans</span></a></div>
      </div>
      <div class="hero-index">EST. 2018 / NG</div>
    </section>

    <section class="stats" aria-label="Eazy Fit statistics">
      <div class="container-fit stats-grid">
        <article v-for="stat in site.stats" :key="stat.label">
          <strong data-counter :data-counter="stat.value" :data-suffix="stat.suffix">0{{ stat.suffix }}</strong>
          <span>{{ stat.label }}</span>
        </article>
      </div>
    </section>

    <section id="about" class="section-pad">
      <div class="container-fit about-grid reveal">
        <div><p class="eyebrow">Built to transform</p><h2>Not just a gym.<br/><span>YOUR ENGINE.</span></h2></div>
        <div><p class="lead">Eazy Fit is for first-timers and experienced athletes alike. Our coaches build clear plans, hold you accountable and help you get measurable results—without guesswork.</p>
          <div class="benefit-grid">
            <article v-for="(b,i) in ['Expert Coaching','Muscle Gain Plans','Fat Loss Programs','Nutrition Guidance']" :key="b"><b>0{{i+1}}</b><h3>{{b}}</h3></article>
          </div>
        </div>
      </div>
    </section>

    <div class="ticker" aria-hidden="true"><div class="ticker-track">STRENGTH • SPEED • RESULTS • DISCIPLINE • STRENGTH • SPEED • RESULTS • DISCIPLINE • STRENGTH • SPEED • RESULTS • DISCIPLINE • STRENGTH • SPEED • RESULTS • DISCIPLINE • </div></div>

    <section id="programs" class="section-pad">
      <div class="container-fit"><p class="eyebrow">Choose your mode</p><h2 class="section-title reveal">Training that <span>moves you.</span></h2>
        <div class="program-grid">
          <article v-for="(p,i) in programs" :key="p.title" class="program-card reveal" :style="{transitionDelay:`${i*60}ms`}"><b>{{p.icon}}</b><h3>{{p.title}}</h3><p>{{p.description}}</p><span aria-hidden="true">↗</span></article>
        </div>
      </div>
    </section>

    <section id="timetable" class="section-pad timetable-section">
      <div class="container-fit"><p class="eyebrow">Find your session</p><h2 class="section-title reveal">Weekly <span>timetable.</span></h2>
        <div class="day-tabs" role="tablist" aria-label="Choose day">
          <button v-for="day in days" :key="day" role="tab" :aria-selected="activeDay===day" @click="activeDay=day">{{day}}</button>
        </div>
        <div class="desktop-timetable">
          <article v-for="day in days" :key="day"><h3>{{day}}</h3><div v-for="c in timetable[day]" :key="c.name" class="class-row"><b>{{c.time}}</b><strong>{{c.name}}</strong><span>{{c.coach}}</span><em>{{c.intensity}}</em></div></article>
        </div>
        <div class="mobile-timetable"><article v-for="c in timetable[activeDay]" :key="c.name" class="class-row"><b>{{c.time}}</b><strong>{{c.name}}</strong><span>{{c.coach}}</span><em>{{c.intensity}}</em></article></div>
      </div>
    </section>

    <section id="pricing" class="section-pad pricing-section diagonal-top">
      <div class="container-fit"><p class="eyebrow">Simple membership</p><h2 class="section-title reveal">Commit to <span>your next level.</span></h2>
        <div class="pricing-grid">
          <article v-for="(plan,i) in plans" :key="plan.name" class="price-card reveal" :class="{popular:plan.popular}" :style="{transitionDelay:`${i*80}ms`}">
            <span v-if="plan.popular" class="popular">Most Popular</span><p>{{plan.term}}</p><h3>{{plan.name}}</h3><div class="price"><small>₦</small>{{plan.price}}</div>
            <ul><li v-for="f in plan.features" :key="f">✓ {{f}}</li></ul>
            <WhatsAppButton label="Join now" :message="`Hi Eazy Fit, I want to join the ${plan.name} plan. Please share more details.`"/>
          </article>
        </div>
      </div>
    </section>

    <section id="transformations" class="section-pad"><div class="container-fit"><p class="eyebrow">Real people. Real work.</p><h2 class="section-title reveal">The results <span>talk.</span></h2>
      <div class="testimonial-grid">
        <article v-for="(t,i) in [{name:'Chinedu A.',result:'-12kg in 10 weeks',quote:'The plan was clear and the coaches kept me honest every single week.'},{name:'Tosin B.',result:'+8kg lean muscle',quote:'I finally know how to train for strength instead of just showing up.'},{name:'Amara K.',result:'First 10K complete',quote:'My conditioning changed completely. I feel faster and more confident.'}]" :key="t.name" class="testimonial reveal"><div class="portrait"><span>{{String(i+1).padStart(2,'0')}}</span></div><strong>{{t.result}}</strong><blockquote>“{{t.quote}}”</blockquote><p>— {{t.name}}</p></article>
      </div>
    </div></section>

    <section id="faq" class="section-pad faq-section"><div class="container-fit faq-grid"><div><p class="eyebrow">Need to know</p><h2 class="section-title reveal">Frequently<br/><span>asked.</span></h2></div>
      <div class="accordion"><article v-for="(faq,i) in faqs" :key="faq.question"><button :aria-expanded="openFaq===i" @click="openFaq=openFaq===i?null:i"><span>{{faq.question}}</span><b>{{openFaq===i?'−':'+'}}</b></button><div v-show="openFaq===i" class="answer">{{faq.answer}}</div></article></div>
    </div></section>

    <section id="contact" class="section-pad contact-section"><div class="container-fit"><div class="closing-banner reveal"><p>Ready to move?</p><h2>Swiftly<br/><span>get fit.</span></h2><WhatsAppButton /></div>
      <div class="contact-grid"><div><p class="eyebrow">Get in touch</p><h2>Start your <span>transformation.</span></h2><form @submit.prevent="submit"><label>Name<input v-model="form.name" required minlength="2" autocomplete="name"></label><label>Phone<input v-model="form.phone" required autocomplete="tel"></label><label>Goal<select v-model="form.goal" required><option value="" disabled>Choose a goal</option><option>Build muscle</option><option>Lose fat</option><option>Improve fitness</option><option>Personal training</option></select></label><label>Message<textarea v-model="form.message" rows="4"></textarea></label><input v-model="form.website" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn" :disabled="sending" type="submit"><span>{{sending?'Sending…':'Send enquiry'}}</span></button><p v-if="success" class="form-success" role="status">{{success}}</p><p v-if="error" class="form-error" role="alert">{{error}}</p></form></div>
      <aside class="contact-info"><h3>Visit Eazy Fit</h3><p>{{site.address}}</p><p><strong>Hours</strong><br/>{{site.hours}}</p><p><strong>Phone</strong><br/><a :href="`tel:${site.phone.replaceAll(' ','')}`">{{site.phone}}</a></p><p><strong>Email</strong><br/><a :href="`mailto:${site.email}`">{{site.email}}</a></p><a class="map" href="https://maps.google.com" target="_blank" rel="noopener noreferrer">Open map →</a></aside></div>
    </div></section>
  </main>
  <AppFooter />
  <FloatingWhatsApp />
</template>
