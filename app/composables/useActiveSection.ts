export function useActiveSection(ids: string[]) {
  const active = ref(ids[0] || 'home')
  onMounted(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) active.value = entry.target.id })
    }, { rootMargin: '-25% 0px -65% 0px' })
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
  })
  return active
}
