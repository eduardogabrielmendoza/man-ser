<template>
  <section ref="root" class="home-hero dark-section">
    <video class="home-hero-video" autoplay muted loop playsinline preload="metadata" poster="/images/inicio/fabrica_home.png" aria-label="Trabajo industrial en MAN-SER">
      <source src="/images/inicio/backgroundwork.mp4" type="video/mp4">
    </video>
    <div class="home-hero-overlay" />
    <div class="home-hero-content shell">
      <div class="hero-copy">
        <p class="section-kicker light">Ingeniería y fabricación industrial</p>
        <h1>Ingeniería para una industria <em>en marcha.</em></h1>
        <p class="hero-lede">Diseñamos y fabricamos equipos para resolver procesos industriales exigentes.</p>
        <ArrowLink to="/contacto" label="Hablemos de su proyecto" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.home-hero-video', { autoAlpha: 0, filter: 'blur(5px)', duration: 1.35, ease: 'power2.out' })
        .from('.hero-copy > *', { y: 48, autoAlpha: 0, stagger: 0.08, duration: 0.9 }, '-=1.15')
      gsap.to('.home-hero-video', { yPercent: 6, scale: 1.035, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: .8 } })
      gsap.to('.hero-copy', { yPercent: 10, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: root.value, start: '48% top', end: 'bottom top', scrub: .8 } })
      gsap.to(root.value, {
        borderBottomLeftRadius: 72,
        borderBottomRightRadius: 72,
        ease: 'none',
        scrollTrigger: { trigger: root.value, start: '38% top', end: 'bottom top', scrub: .6 },
      })
    })
    return () => mm.revert()
  }, root.value ?? undefined)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.home-hero{position:relative;min-height:100svh;overflow:hidden}.home-hero-video{position:absolute;inset:-6% 0;width:100%;height:112%;object-fit:cover;opacity:.82}.home-hero-overlay{position:absolute;inset:0;background:radial-gradient(circle at 73% 40%,transparent 0,rgba(8,10,12,.1) 28%,rgba(8,10,12,.68) 76%),linear-gradient(0deg,rgba(8,10,12,.84),rgba(8,10,12,.04) 70%)}.home-hero-content{position:relative;z-index:2;display:flex;min-height:100svh;padding-top:130px;padding-bottom:78px;align-items:flex-end}.hero-copy{max-width:820px}h1{max-width:820px;margin:18px 0 24px;font-size:clamp(3.25rem,5.5vw,6.15rem);font-weight:300;line-height:.94;letter-spacing:-.058em;text-wrap:balance}h1 em{color:rgba(255,255,255,.52);font-style:normal}.hero-lede{max-width:510px;margin:0 0 30px;color:rgba(255,255,255,.72);font-size:clamp(.92rem,1.05vw,1.08rem);line-height:1.6}@media(max-width:800px){.home-hero-content{padding-top:112px;padding-bottom:74px}h1{max-width:610px;font-size:clamp(3rem,12.2vw,4.9rem);line-height:.94}.home-hero-video{object-position:63% center}.home-hero-overlay{background:linear-gradient(0deg,rgba(8,10,12,.92),rgba(8,10,12,.08) 78%)}}@media(max-width:480px){h1{font-size:clamp(2.85rem,13.5vw,4.25rem)}.hero-lede{max-width:330px}}
</style>
