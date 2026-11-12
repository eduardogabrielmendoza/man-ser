<template>
  <section ref="root" class="products-hero dark-section">
    <img class="products-hero-media" src="/images/productos/productos_header.png" alt="Máquina lavadora industrial fabricada por MAN-SER" fetchpriority="high" decoding="async">
    <div class="products-hero-scrim" />
    <div class="products-hero-content shell">
      <div class="products-hero-copy">
        <p class="section-kicker light">Productos MAN-SER</p>
        <h1>Equipos pensados desde el <em>proceso real.</em></h1>
        <p>Explore cada sistema en movimiento y conozca la ingeniería que define su funcionamiento, integración y vida útil.</p>
        <a class="hero-cue" href="#catalogo"><span>Explorar los sistemas</span><i aria-hidden="true">↓</i></a>
      </div>
      <div class="hero-index" aria-hidden="true"><span>01</span><i /><span>03</span></div>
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
        .from('.products-hero-media', { autoAlpha: 0, filter: 'blur(5px)', duration: 1.35, ease: 'power2.out' })
        .from('.products-hero-copy > *', { y: 46, autoAlpha: 0, filter: 'blur(8px)', stagger: .075, duration: .9 }, '-=.92')
        .from('.hero-index', { autoAlpha: 0, x: 22, duration: .7 }, '-=.7')
      gsap.to('.products-hero-media', { scale: 1.04, yPercent: 5, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: .75 } })
      gsap.to('.products-hero-copy', { yPercent: 9, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: root.value, start: '48% top', end: 'bottom top', scrub: .7 } })
      gsap.to(root.value, { borderBottomLeftRadius: 72, borderBottomRightRadius: 72, ease: 'none', scrollTrigger: { trigger: root.value, start: '40% top', end: 'bottom top', scrub: .6 } })
    })
    return () => mm.revert()
  }, root.value ?? undefined)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.products-hero{position:relative;min-height:100svh;overflow:hidden;isolation:isolate}.products-hero-media{position:absolute;z-index:-2;inset:-5% 0;width:100%;height:110%;object-fit:cover;object-position:center}.products-hero-scrim{position:absolute;z-index:-1;inset:0;background:radial-gradient(circle at 70% 38%,transparent 0,rgba(7,9,11,.08) 30%,rgba(7,9,11,.68) 80%),linear-gradient(0deg,rgba(7,9,11,.9),rgba(7,9,11,.04) 67%)}.products-hero-content{position:relative;display:flex;min-height:100svh;padding-top:130px;padding-bottom:70px;align-items:flex-end}.products-hero-copy{max-width:880px}.products-hero h1{max-width:880px;margin:20px 0 25px;font-size:clamp(3.3rem,6vw,6.65rem);font-weight:300;line-height:.92;letter-spacing:-.06em;text-wrap:balance}.products-hero h1 em{color:rgba(255,255,255,.48);font-style:normal}.products-hero-copy>p:nth-of-type(2){max-width:550px;margin:0;color:rgba(255,255,255,.72);font-size:clamp(.92rem,1.1vw,1.08rem);line-height:1.65}.hero-cue{display:flex;width:max-content;margin-top:34px;align-items:center;gap:16px;color:rgba(255,255,255,.86);font-size:.78rem}.hero-cue i{display:grid;width:42px;height:42px;border:1px solid rgba(255,255,255,.27);border-radius:50%;place-items:center;font-style:normal;transition:color .3s ease,background .3s ease,transform .45s var(--ease)}.hero-cue:hover i{color:var(--onyx);background:white;transform:translateY(4px)}.hero-index{position:absolute;right:0;bottom:78px;display:flex;width:min(270px,22vw);align-items:center;gap:12px;color:rgba(255,255,255,.52);font-size:.64rem;letter-spacing:.08em}.hero-index i{height:1px;background:rgba(255,255,255,.28);flex:1}@media(max-width:800px){.products-hero-content{padding-top:112px;padding-bottom:68px}.products-hero h1{max-width:650px;font-size:clamp(3rem,12vw,5.2rem)}.products-hero-media{object-position:56% center}.products-hero-scrim{background:linear-gradient(0deg,rgba(7,9,11,.94),rgba(7,9,11,.13) 76%)}.hero-index{display:none}}@media(max-width:480px){.products-hero h1{font-size:clamp(2.85rem,13.4vw,4.2rem)}.products-hero-copy>p:nth-of-type(2){max-width:340px}}
</style>
