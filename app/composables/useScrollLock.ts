export function useScrollLock() {
  let previous = ''
  const lock = () => { previous = document.body.style.overflow; document.body.style.overflow = 'hidden' }
  const unlock = () => { document.body.style.overflow = previous }
  return { lock, unlock }
}
