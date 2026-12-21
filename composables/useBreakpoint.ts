/** mobil < 768, tablet 768–1199, masaüstü ≥ 1200. SSR'de masaüstü varsayılır, mount sonrası güncellenir. */
export function useBreakpoint() {
  const width = useState('viewport-width', () => 1280)

  onMounted(() => {
    const update = () => (width.value = window.innerWidth)
    update()
    window.addEventListener('resize', update, { passive: true })
    onBeforeUnmount(() => window.removeEventListener('resize', update))
  })

  return {
    width,
    isMobile: computed(() => width.value < 768),
    isTablet: computed(() => width.value >= 768 && width.value < 1200),
    isDesktop: computed(() => width.value >= 1200),
  }
}
