<template>
  <section ref="root" class="process-story dark-section">
    <div class="shell process-head">
      <p class="section-kicker light">Capacidad conectada</p>
      <h2>Cuatro estaciones. <span>Un solo sistema productivo.</span></h2>
    </div>

    <div ref="layout" class="shell process-layout">
      <div class="industrial-map" aria-label="Flujo industrial de cuatro estaciones">
        <div class="map-title"><span>Flujo de proyecto / MAN-SER</span><i>EN LÍNEA</i></div>
        <div ref="rail" class="flow-rail">
          <span class="flow-base" />
          <span class="flow-fill" />
          <span class="flow-carrier"><i /></span>
          <div v-for="(item, index) in steps" :key="item.index" class="flow-station" :class="{ active: activeStep === index, complete: activeStep > index }">
            <span class="station-number">{{ item.index }}</span>
            <span class="station-icon"><component :is="item.icon" :size="22" weight="light" /></span>
            <div><b>{{ item.signal }}</b><small>{{ item.detail }}</small></div>
            <i class="station-state">{{ activeStep > index ? 'LISTO' : activeStep === index ? 'ACTIVO' : 'ESPERA' }}</i>
          </div>
        </div>
        <div class="map-telemetry"><span><i /> Ingeniería</span><span><i /> Producción</span><span>AR / CBA</span></div>
      </div>

      <div class="process-steps">
        <article v-for="(item, index) in steps" :key="item.index" :class="{ active: activeStep === index }">
          <span>{{ item.index }} / 04</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.copy }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { PhCheckCircle, PhCube, PhFactory, PhMagnifyingGlass } from '@phosphor-icons/vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const root = ref<HTMLElement | null>(null)
const layout = ref<HTMLElement | null>(null)
const rail = ref<HTMLElement | null>(null)
const activeStep = ref(0)
let ctx: gsap.Context | undefined

const steps = [
  { index: '01', icon: PhMagnifyingGlass, signal: 'INPUT / CAMPO', detail: 'Variables verificadas', title: 'Relevamiento', copy: 'Leemos el proceso, sus restricciones y el resultado industrial que debe alcanzar.' },
  { index: '02', icon: PhCube, signal: 'CAD / CAE', detail: 'Solución validada', title: 'Ingeniería', copy: 'Convertimos el relevamiento en una solución técnica clara, integrable y fabricable.' },
  { index: '03', icon: PhFactory, signal: 'PLANTA / CNC', detail: 'Trazabilidad activa', title: 'Fabricación', copy: 'Conectamos corte, conformado, soldadura, mecanizado y montaje bajo un mismo control.' },
  { index: '04', icon: PhCheckCircle, signal: 'OUTPUT / LÍNEA', detail: 'Sistema operativo', title: 'Puesta en marcha', copy: 'Sostenemos el desempeño con instalación, adaptación y conocimiento de planta.' },
]

onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 861px) and (prefers-reduced-motion: no-preference)', () => {
      if (!layout.value) return
      root.value?.classList.add('process-pinned')
      gsap.set('.flow-fill', { scaleY: 0 })
      gsap.set('.flow-carrier', { y: 0 })
      gsap.fromTo('.process-head > *',
        { y: 34, autoAlpha: 0, filter: 'blur(12px)' },
        { y: 0, autoAlpha: 1, filter: 'blur(0px)', stagger: .04, ease: 'none', scrollTrigger: { trigger: '.process-head', start: 'top 82%', end: 'top 54%', scrub: .7 } },
      )

      const hold = { progress: 0 }
      const graphShare = 3.8 / 4.4
      const timeline = gsap.timeline({
        scrollTrigger: {
          id: 'process-flow',
          trigger: layout.value,
          start: 'top top+=96',
          // The graph takes 3.8 viewports. The final .6 viewport is exactly
          // the lateral entry time of TrustServices, with no dead scroll.
          end: () => `+=${Math.round(window.innerHeight * 4.4)}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: .85,
          invalidateOnRefresh: true,
          // This scene comes after the three pinned product chapters. It must
          // measure its start after their pin spacers have been calculated.
          refreshPriority: -10,
          onUpdate: self => {
            const graphProgress = Math.min(1, self.progress / graphShare)
            const next = Math.min(steps.length - 1, Math.floor(graphProgress * steps.length))
            if (next !== activeStep.value) activeStep.value = next
          },
        },
      })

      timeline
        .to('.flow-fill', { scaleY: 1, duration: graphShare * .88, ease: 'none' }, 0)
        .to('.flow-carrier', {
          y: () => Math.max(0, (rail.value?.clientHeight ?? 0) - 68),
          duration: graphShare * .88,
          ease: 'none',
        }, 0)
        .to(hold, { progress: .8, duration: graphShare * .12, ease: 'none' }, graphShare * .88)
        .to(hold, { progress: 1, duration: 1 - graphShare, ease: 'none' }, graphShare)

      return () => root.value?.classList.remove('process-pinned')
    })

    mm.add('(max-width: 860px) and (prefers-reduced-motion: no-preference)', () => {
      if (!layout.value) return
      root.value?.classList.add('process-mobile-pinned')
      gsap.set('.flow-fill', { scaleY: 0 })
      gsap.set('.flow-carrier', { y: 0 })

      const playhead = { progress: 0 }
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: layout.value,
          start: 'top top+=72',
          end: () => `+=${Math.round((layout.value?.clientHeight || window.innerHeight) * 3.15)}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: .72,
          invalidateOnRefresh: true,
          refreshPriority: -10,
          onUpdate: self => {
            const next = Math.min(steps.length - 1, Math.floor(self.progress * steps.length))
            if (next !== activeStep.value) activeStep.value = next
          },
        },
      })

      timeline
        .to('.flow-fill', { scaleY: 1, duration: .94, ease: 'none' }, 0)
        .to('.flow-carrier', {
          y: () => Math.max(0, (rail.value?.clientHeight ?? 0) - 48),
          duration: .94,
          ease: 'none',
        }, 0)
        .to(playhead, { progress: 1, duration: .06, ease: 'none' }, .94)

      return () => root.value?.classList.remove('process-mobile-pinned')
    })
    return () => mm.revert()
  }, root.value ?? undefined)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.process-story { position: relative; z-index: 2; margin-top: -100svh; padding: clamp(110px, 14vw, 190px) 0; overflow: hidden; border-radius: 56px 56px 0 0; box-shadow: 0 -20px 64px rgba(0,0,0,.14); }
.process-head { display: grid; margin-bottom: 100px; grid-template-columns: .52fr 1.48fr; gap: 70px; }
.process-head h2 { max-width: 900px; margin: 0; font-size: clamp(3rem, 6.1vw, 6.3rem); font-weight: 300; line-height: .94; letter-spacing: -.06em; }
.process-head h2 span { color: rgba(255,255,255,.38); }
.process-layout { display: grid; grid-template-columns: 1.08fr .72fr; gap: clamp(80px, 9vw, 150px); }
.industrial-map { position: sticky; top: 96px; height: calc(100svh - 120px); min-height: 560px; padding: 26px; border: 1px solid rgba(255,255,255,.12); border-radius: 26px; background: linear-gradient(145deg, #15191c, #0c0f11); box-shadow: inset 0 1px rgba(255,255,255,.05); }
.map-title, .map-telemetry { display: flex; align-items: center; justify-content: space-between; color: rgba(255,255,255,.42); font-size: .58rem; letter-spacing: .11em; }
.map-title { padding-bottom: 19px; border-bottom: 1px solid rgba(255,255,255,.1); }
.map-title i { color: #83a9d8; font-style: normal; }
.flow-rail { position: relative; display: flex; height: calc(100% - 76px); padding: 20px 0; flex-direction: column; justify-content: space-between; }
.flow-base, .flow-fill { position: absolute; top: 42px; bottom: 42px; left: 23px; width: 1px; background: rgba(255,255,255,.16); }
.flow-fill { background: var(--blue); transform: scaleY(0); transform-origin: top; will-change: transform; }
.flow-carrier { position: absolute; z-index: 3; top: 20px; left: 17px; display: grid; width: 13px; height: 28px; border: 1px solid #80ace1; border-radius: 4px; place-items: center; background: #123b6b; box-shadow: 0 0 18px rgba(36,102,180,.46); will-change: transform; }
.flow-carrier i { width: 3px; height: 3px; border-radius: 50%; background: white; }
.flow-station { position: relative; z-index: 2; display: grid; min-height: 86px; padding: 14px 16px 14px 0; border: 1px solid transparent; border-radius: 15px; grid-template-columns: 48px 48px 1fr auto; align-items: center; color: rgba(255,255,255,.34); transition: color .28s ease, border-color .28s ease, background .28s ease, transform .38s var(--ease); }
.flow-station.active { border-color: rgba(75,130,196,.45); color: white; background: rgba(31,72,120,.18); transform: translateX(7px); }
.flow-station.complete { color: rgba(255,255,255,.62); }
.station-number { font-size: .6rem; text-align: center; }
.station-icon { display: grid; width: 38px; aspect-ratio: 1; border: 1px solid rgba(255,255,255,.13); border-radius: 9px; place-items: center; }
.flow-station.active .station-icon, .flow-station.complete .station-icon { border-color: #3976bb; color: #8eb7e5; background: #13375f; }
.flow-station b, .flow-station small { display: block; }
.flow-station b { font-size: .63rem; font-weight: 600; letter-spacing: .09em; }
.flow-station small { margin-top: 6px; color: rgba(255,255,255,.35); font-size: .63rem; }
.station-state { font-size: .53rem; font-style: normal; letter-spacing: .08em; }
.flow-station.active .station-state, .flow-station.complete .station-state { color: #83a9d8; }
.map-telemetry { height: 28px; border-top: 1px solid rgba(255,255,255,.1); }
.map-telemetry span { display: flex; align-items: center; gap: 6px; }
.map-telemetry i { display: inline-block; width: 5px; height: 5px; border-radius: 50%; background: #3976bb; }
.process-steps article { display: flex; min-height: 78vh; padding-block: 12vh; border-top: 1px solid var(--light-line); flex-direction: column; justify-content: center; opacity: .28; transform: translateY(16px); transition: opacity .32s ease, transform .48s var(--ease); }
.process-steps article.active { opacity: 1; transform: none; }
.process-steps article > span { color: rgba(255,255,255,.38); font-size: .64rem; letter-spacing: .08em; }
.process-steps h3 { margin: 22px 0; font-size: clamp(2.6rem, 5vw, 5.2rem); font-weight: 300; line-height: 1; letter-spacing: -.055em; }
.process-steps p { max-width: 420px; margin: 0; color: rgba(255,255,255,.55); line-height: 1.7; }

.process-pinned .process-layout { height: calc(100svh - 116px); min-height: 620px; }
.process-pinned .industrial-map { position: relative; top: auto; height: 100%; min-height: 0; }
.process-pinned .process-steps { position: relative; height: 100%; }
.process-pinned .process-steps article { position: absolute; inset: 0; min-height: 0; padding-block: 12vh; opacity: 0; filter: blur(8px); transform: translateY(24px); pointer-events: none; }
.process-pinned .process-steps article.active { opacity: 1; filter: blur(0); transform: none; pointer-events: auto; }

@media (max-width: 860px) {
  .process-story { margin-top: 0; border-radius: 0; box-shadow: none; }
  .process-story { padding: 88px 0 72px; }
  .process-head { grid-template-columns: 1fr; gap: 22px; margin-bottom: 48px; }
  .process-head h2 { max-width: 660px; font-size: clamp(2.75rem, 10.5vw, 4.8rem); }
  .process-layout { display: block; }
  .industrial-map { position: relative; top: auto; height: auto; min-height: 0; margin-bottom: 38px; padding: 20px; }
  .flow-rail { height: auto; min-height: 430px; padding-block: 14px; gap: 4px; }
  .flow-base, .flow-fill { top: 38px; bottom: 38px; left: 18px; }
  .flow-carrier { top: 14px; left: 12px; }
  .flow-station { min-height: 72px; grid-template-columns: 38px 45px 1fr; padding: 9px 8px 9px 0; color: rgba(255,255,255,.38); }
  .flow-station.active { transform: translateX(4px); }
  .station-state { display: none; }
  .process-steps { display: grid; gap: 12px; }
  .process-steps article { min-height: 0; padding: 38px 0; opacity: 1; transform: none; }

  .process-mobile-pinned .process-layout { display: grid; height: calc(100svh - 84px); min-height: 680px; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(430px, 1.45fr) minmax(190px, .55fr); gap: 18px; }
  .process-mobile-pinned .industrial-map { width: 100%; height: 100%; min-width: 0; min-height: 0; margin: 0; }
  .process-mobile-pinned .flow-rail { height: calc(100% - 76px); min-height: 0; }
  .process-mobile-pinned .process-steps { position: relative; display: block; width: 100%; height: 100%; min-width: 0; overflow: hidden; }
  .process-mobile-pinned .process-steps article { position: absolute; inset: 0; display: flex; padding: 18px 0 8px; border-top: 1px solid var(--light-line); flex-direction: column; justify-content: center; opacity: 0; filter: blur(7px); transform: translateY(18px); pointer-events: none; }
  .process-mobile-pinned .process-steps article.active { opacity: 1; filter: blur(0); transform: none; pointer-events: auto; }
  .process-mobile-pinned .process-steps h3 { margin: 10px 0 8px; font-size: clamp(2.15rem, 10vw, 3.8rem); }
  .process-mobile-pinned .process-steps p { max-width: 100%; font-size: .86rem; line-height: 1.52; overflow-wrap: anywhere; }
}

@media (max-width: 520px) {
  .process-story { padding-top: 76px; }
  .process-head { margin-bottom: 38px; }
  .process-head h2 { font-size: clamp(2.65rem, 12vw, 3.65rem); }
  .process-mobile-pinned .process-layout { min-height: 0; grid-template-rows: minmax(0, 1.42fr) minmax(176px, .58fr); }
  .industrial-map { padding: 14px; border-radius: 22px; }
  .map-title { padding-bottom: 13px; font-size: .48rem; letter-spacing: .07em; }
  .flow-rail { padding-block: 8px; }
  .flow-base, .flow-fill { top: 30px; bottom: 30px; left: 15px; }
  .flow-carrier { top: 8px; left: 9px; }
  .flow-station { min-height: 62px; grid-template-columns: 31px 39px minmax(0,1fr); }
  .station-number { font-size: .54rem; }
  .station-icon { width: 34px; }
  .flow-station b { font-size: .56rem; }
  .flow-station small { margin-top: 4px; font-size: .56rem; }
  .map-telemetry { font-size: .47rem; letter-spacing: .06em; }
}
</style>
