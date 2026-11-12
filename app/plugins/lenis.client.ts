import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default defineNuxtPlugin((nuxtApp) => {
  // Touch devices already provide high-quality inertial scrolling. Keeping
  // Lenis out of mobile pinned/canvas scenes avoids competing scroll clocks.
  if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 860px)').matches) return

  gsap.registerPlugin(ScrollTrigger)
  // Mobile browser chrome continuously changes window.innerHeight while the
  // user scrolls. Ignoring those tiny resizes prevents pinned scenes from
  // being rebuilt mid-gesture and visibly trembling.
  ScrollTrigger.config({ ignoreMobileResize: true })
  const lenis = new Lenis({
    autoRaf: false,
    autoToggle: true,
    smoothWheel: true,
    syncTouch: false,
    lerp: .085,
    wheelMultiplier: .9,
    touchMultiplier: 1,
    anchors: { offset: -88 },
  })

  const updateScrollTrigger = () => ScrollTrigger.update()
  const updateLenis = (time: number) => lenis.raf(time * 1000)

  lenis.on('scroll', updateScrollTrigger)
  gsap.ticker.add(updateLenis)
  gsap.ticker.lagSmoothing(0)

  const router = useRouter()
  const removeRouteGuard = router.beforeEach(() => {
    lenis.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
  })

  nuxtApp.hook('page:finish', () => {
    requestAnimationFrame(() => {
      lenis.resize()
      ScrollTrigger.refresh()
    })
  })

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      lenis.off('scroll', updateScrollTrigger)
      gsap.ticker.remove(updateLenis)
      removeRouteGuard()
      lenis.destroy()
    })
  }
})
