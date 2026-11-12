<template>
  <section ref="root" class="trust-services">
    <div class="trust-stage">
      <div class="trust-layer">
        <div class="shell trust-heading">
          <p class="section-kicker">Confianza industrial</p>
          <h2>Empresas que nos eligen para hacer avanzar sus procesos.</h2>
        </div>

        <div class="logo-rail" aria-label="Empresas que confían en MAN-SER">
          <div class="logo-track">
            <template v-for="repeat in 2" :key="repeat">
              <div v-for="client in clientLogos" :key="`${repeat}-${client.alt}`" class="logo-cell">
                <img :src="client.src" :alt="repeat === 1 ? client.alt : ''" :aria-hidden="repeat === 2" loading="lazy" decoding="async">
              </div>
            </template>
          </div>
        </div>
      </div>

      <div class="service-layer">
        <div class="shell service-grid">
          <article class="service-image"><img src="/images/inicio/img_servicios.png" alt="Procesos de fabricación dentro de MAN-SER" loading="lazy" decoding="async"></article>
          <div class="service-copy">
            <p class="section-kicker">Servicios</p>
            <h2>Capacidad técnica que toma forma.</h2>
            <p>Corte, conformado, soldadura, mecanizado y diseño conectados para resolver proyectos completos.</p>
            <ArrowLink to="/servicios" label="Explorar servicios" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { clientLogos } from '~/data/site'

gsap.registerPlugin(ScrollTrigger)

const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined
let removeRefreshSync: (() => void) | undefined

onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      const hold = { progress: 0 }
      let refreshQueued = false
      const alignWithProcessExit = () => {
        const element = root.value
        const processFlow = ScrollTrigger.getById('process-flow')
        if (!element || !processFlow) return

        const currentMargin = Number.parseFloat(getComputedStyle(element).marginTop) || 0
        const naturalTop = element.getBoundingClientRect().top + window.scrollY - currentMargin
        const targetTop = processFlow.end - window.innerHeight * .6
        const nextMargin = Math.min(0, targetTop - naturalTop)

        if (Math.abs(nextMargin - currentMargin) < 1) return
        element.style.marginTop = `${nextMargin}px`
        if (!refreshQueued) {
          refreshQueued = true
          requestAnimationFrame(() => {
            refreshQueued = false
            ScrollTrigger.refresh()
          })
        }
      }

      ScrollTrigger.addEventListener('refresh', alignWithProcessExit)
      removeRefreshSync = () => ScrollTrigger.removeEventListener('refresh', alignWithProcessExit)

      gsap.set('.trust-stage', { xPercent: 103 })
      gsap.set('.service-layer', { yPercent: 100.5 })
      gsap.set('.service-copy > *', { y: 28, autoAlpha: 0, filter: 'blur(9px)' })
      gsap.set(['.trust-heading > *', '.logo-rail'], { y: 28, autoAlpha: 0, filter: 'blur(10px)' })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.value,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
          refreshPriority: -20,
        },
      })

      timeline
        .to('.trust-stage', { xPercent: 0, duration: .24, ease: 'power2.inOut' }, 0)
        .to([root.value, '.trust-stage'], { borderRadius: 0, duration: .08, ease: 'power2.inOut' }, .16)
        .to(['.trust-heading > *', '.logo-rail'], { y: 0, autoAlpha: 1, filter: 'blur(0px)', stagger: .014, duration: .13, ease: 'power2.out' }, .10)
        .to(hold, { progress: .35, duration: .30, ease: 'none' }, .24)
        .to('.service-layer', { yPercent: 0, duration: .24, ease: 'power2.inOut' }, .54)
        .to('.service-layer', { borderRadius: 0, duration: .10, ease: 'power2.inOut' }, .68)
        .fromTo('.service-image img', { scale: 1.055 }, { scale: 1, duration: .24, ease: 'power2.out' }, .54)
        .to('.service-copy > *', { y: 0, autoAlpha: 1, filter: 'blur(0px)', stagger: .018, duration: .12, ease: 'power2.out' }, .78)
        .to(hold, { progress: 1, duration: .10, ease: 'none' }, .90)

      requestAnimationFrame(() => {
        alignWithProcessExit()
        ScrollTrigger.refresh()
      })

      return () => {
        removeRefreshSync?.()
        removeRefreshSync = undefined
        root.value?.style.removeProperty('margin-top')
      }
    })
    return () => mm.revert()
  }, root.value ?? undefined)
})

onBeforeUnmount(() => {
  removeRefreshSync?.()
  ctx?.revert()
})
</script>

<style scoped>
.trust-services { position: relative; z-index: 3; height: 350vh; margin-top: 0; overflow: clip; border-radius: 56px; background: transparent; }
.trust-stage { position: sticky; top: 0; height: 100svh; overflow: hidden; border-radius: inherit; background: #efeee9; box-shadow: -20px 0 64px rgba(15,18,20,.14); will-change: transform; }
.trust-layer, .service-layer { position: absolute; inset: 0; }
.trust-layer { display: flex; padding-top: clamp(110px, 12vh, 150px); padding-bottom: clamp(72px, 10vh, 112px); flex-direction: column; }
.trust-heading { display: grid; grid-template-columns: .55fr 1.45fr; gap: 60px; align-items: start; }
.trust-heading h2 { max-width: 880px; margin: 0; font-size: clamp(3rem, 5.8vw, 6rem); font-weight: 300; line-height: .95; letter-spacing: -.058em; }
.logo-rail { position: relative; margin-top: auto; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); overflow: hidden; }
.logo-rail::before, .logo-rail::after { position: absolute; z-index: 2; top: 0; bottom: 0; width: 7vw; pointer-events: none; content: ''; }
.logo-rail::before { left: 0; background: linear-gradient(90deg, #efeee9, transparent); }
.logo-rail::after { right: 0; background: linear-gradient(-90deg, #efeee9, transparent); }
.logo-track { display: flex; width: max-content; animation: trust-marquee 22s linear infinite; will-change: transform; }
.logo-cell { display: grid; width: 230px; height: 160px; border-right: 1px solid var(--line); place-items: center; }
.logo-cell img { width: min(54%, 112px); max-height: 48px; object-fit: contain; filter: grayscale(1); opacity: .55; transition: filter .2s ease, opacity .2s ease; }
.service-layer { z-index: 2; display: grid; overflow: hidden; border-radius: 56px; color: var(--onyx); background: var(--paper); place-items: center; box-shadow: 0 -16px 48px rgba(15,18,20,.08); will-change: transform, border-radius; }
.service-grid { display: grid; grid-template-columns: 1.12fr .88fr; gap: clamp(55px, 8vw, 120px); align-items: center; }
.service-image { position: relative; height: min(72vh, 720px); overflow: hidden; border-radius: var(--radius-lg); }
.service-image img { width: 100%; height: 100%; object-fit: cover; will-change: transform; }
.service-copy h2 { max-width: 650px; margin: 28px 0 25px; font-size: clamp(3rem, 5.8vw, 6rem); font-weight: 300; line-height: .95; letter-spacing: -.06em; }
.service-copy > p:not(.section-kicker) { max-width: 450px; margin: 0 0 32px; color: #62676b; line-height: 1.7; }

@keyframes trust-marquee { to { transform: translateX(-50%); } }

@media (hover: hover) and (pointer: fine) {
  .logo-cell:hover img { filter: grayscale(0); opacity: .9; }
}

@media (max-width: 800px) {
  .trust-services { height: auto; }
  .trust-services { margin-top: 0 !important; border-radius: 28px 28px 0 0; background: #efeee9; }
  .trust-stage { position: relative; height: auto; overflow: visible; }
  .trust-layer, .service-layer { position: relative; inset: auto; }
  .trust-layer { padding-top: 92px; padding-bottom: 68px; }
  .trust-heading { grid-template-columns: 1fr; gap: 26px; padding-bottom: 60px; }
  .logo-rail { margin-top: 0; }
  .logo-cell { width: 170px; height: 118px; }
  .service-layer { display: block; padding: 92px 0; border-radius: 28px 28px 0 0; box-shadow: none; }
  .service-grid { grid-template-columns: 1fr; }
  .service-image { height: 520px; }
  .service-copy { padding-top: 4px; }
}

@media (max-width: 520px) {
  .service-image { height: 440px; }
  .trust-heading h2, .service-copy h2 { font-size: clamp(2.8rem, 13vw, 4.3rem); }
}

@media (prefers-reduced-motion: reduce) {
  .logo-track { animation: none; }
}
</style>
