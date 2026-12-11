export function useCounter() {
  onMounted(() => {
    document.querySelectorAll<HTMLElement>('[data-counter]').forEach(el => {
      const target = Number(el.dataset.counter || 0)
      const suffix = el.dataset.suffix || ''
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = `${target}${suffix}`
        return
      }
      const observer = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1500, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          el.textContent = `${Math.round(target * eased).toLocaleString()}${suffix}`
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }, { threshold: 0.5 })
      observer.observe(el)
    })
  })
}
