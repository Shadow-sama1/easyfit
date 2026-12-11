<template>
  <footer class="footer"><div class="container-fit footer-grid"><div><AppLogo/><p>Swift Body Gain</p></div><nav aria-label="Footer navigation"><a href="#about">About</a><a href="#programs">Programs</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></nav><div class="socials"><a v-for="(url,label) in socials" :key="label" :href="url" :aria-label="label">{{label}}</a></div></div><div class="container-fit footer-bottom"><span>© {{year}} Eazy Fit.</span><span><a href="#privacy">Privacy</a> · <a href="#terms">Terms</a></span></div></footer>
</template>
<script setup lang="ts">
import { site } from '~/data/site'
const year=new Date().getFullYear()
const socials={Instagram:site.socials.instagram,Facebook:site.socials.facebook,TikTok:site.socials.tiktok}
</script>
