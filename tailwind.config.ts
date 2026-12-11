import type { Config } from 'tailwindcss'
export default <Config>{
  content: ['./app/**/*.{vue,js,ts}', './app.vue'],
  theme: {
    extend: {
      colors: { 'ef-black':'#0A0A0A', 'ef-graphite':'#1F1F23', 'ef-red':'#E11D2E', 'ef-lime':'#C6FF00' },
      fontFamily: { display:['Anton','Impact','sans-serif'], body:['Inter','sans-serif'] }
    }
  }
}
