<template>
  <section ref="root" class="purpose-narrative">
    <div class="purpose-sticky shell">
      <article class="purpose-chapter mission-chapter">
        <div class="purpose-copy">
          <div class="purpose-meta"><p class="section-kicker">Misión</p><span>01 / 02</span></div>
          <h2>Aportar soluciones industriales confiables.</h2>
          <p>Integramos conocimiento técnico y capacidad de fabricación para resolver cada necesidad con criterio, precisión y continuidad.</p>
        </div>
        <div class="purpose-scene mission-scene" aria-label="Representación industrial de la misión de MAN-SER">
          <div class="scene-caption"><span>SISTEMA PRODUCTIVO</span><strong>DEL RELEVAMIENTO A LA ENTREGA</strong></div>
          <div class="factory-grid" aria-hidden="true" /><div class="factory-floor" aria-hidden="true" />
          <div class="machine machine-left" aria-hidden="true"><i /><b /></div>
          <div class="machine machine-center" aria-hidden="true"><i /><b /></div>
          <div class="machine machine-right" aria-hidden="true"><i /><b /></div>
          <div class="conveyor" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div class="factory-piece piece-1" aria-hidden="true" /><div class="factory-piece piece-2" aria-hidden="true" /><div class="factory-piece piece-3" aria-hidden="true" />
          <div class="scene-steps"><span><b>01</b>Entender</span><i /><span><b>02</b>Diseñar</span><i /><span><b>03</b>Fabricar</span><i /><span><b>04</b>Entregar</span></div>
        </div>
      </article>

      <article class="purpose-chapter vision-chapter">
        <div class="purpose-copy">
          <div class="purpose-meta"><p class="section-kicker">Visión</p><span>02 / 02</span></div>
          <h2>Seguir creciendo como un socio elegido.</h2>
          <p>Construimos vínculos duraderos a partir de la calidad del trabajo, la mejora constante y una capacidad industrial que evoluciona con cada proyecto.</p>
        </div>
        <div class="purpose-scene vision-scene" aria-label="Representación industrial de la visión de MAN-SER">
          <div class="scene-caption"><span>CAPACIDAD EN EVOLUCIÓN</span><strong>CRECIMIENTO SOSTENIDO</strong></div>
          <div class="vision-grid" aria-hidden="true" /><div class="vision-horizon" aria-hidden="true" />
          <div class="vision-platform platform-1" aria-hidden="true"><i /><b /></div><div class="vision-platform platform-2" aria-hidden="true"><i /><b /></div><div class="vision-platform platform-3" aria-hidden="true"><i /><b /></div>
          <div class="vision-column column-1"><span>01</span><strong>Oficio</strong><small>Experiencia aplicada</small></div>
          <div class="vision-column column-2"><span>02</span><strong>Calidad</strong><small>Procesos consistentes</small></div>
          <div class="vision-column column-3"><span>03</span><strong>Confianza</strong><small>Relaciones duraderas</small></div>
          <div class="vision-beam" aria-hidden="true"><i /></div><div class="vision-mark">MAN-SER <span>→</span></div>
        </div>
      </article>
      <div class="purpose-progress" aria-hidden="true"><span>MISIÓN</span><i><b /></i><span>VISIÓN</span></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const root = ref<HTMLElement | null>(null)
let context: gsap.Context | undefined

onMounted(() => {
  if (!root.value) return
  gsap.registerPlugin(ScrollTrigger)
  context = gsap.context(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 851px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set('.vision-chapter', { autoAlpha: 0, y: 36 })
      gsap.set('.machine, .factory-piece, .vision-platform, .vision-column, .vision-beam, .vision-mark', { autoAlpha: 0 })
      const timeline = gsap.timeline({ scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom bottom', scrub: 0.7, invalidateOnRefresh: true } })
      timeline
        .fromTo('.factory-floor', { scale: 0.88, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.14, ease: 'power2.out' }, 0)
        .to('.machine', { autoAlpha: 1, stagger: 0.035, duration: 0.15, ease: 'power2.out' }, 0.05)
        .to('.factory-piece', { autoAlpha: 1, stagger: 0.035, duration: 0.12 }, 0.14)
        .fromTo('.scene-steps > *', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: 0.025, duration: 0.11 }, 0.18)
        .to('.mission-chapter', { autoAlpha: 0, y: -30, duration: 0.18, ease: 'power2.inOut' }, 0.42)
        .to('.vision-chapter', { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power2.inOut' }, 0.5)
        .to('.vision-platform', { autoAlpha: 1, stagger: 0.04, duration: 0.17, ease: 'power2.out' }, 0.57)
        .to('.vision-column', { autoAlpha: 1, stagger: 0.045, duration: 0.18, ease: 'power2.out' }, 0.65)
        .to('.vision-beam, .vision-mark', { autoAlpha: 1, duration: 0.14 }, 0.82)
        .to('.purpose-progress b', { scaleX: 1, duration: 1, ease: 'none' }, 0)
    })
    return () => media.revert()
  }, root.value)
})
onBeforeUnmount(() => context?.revert())
</script>

<style scoped>
.purpose-narrative { position: relative; height: 235svh; background: var(--paper); }
.purpose-sticky { position: sticky; top: 0; height: 100svh; padding-top: 112px; padding-bottom: 48px; overflow: hidden; }
.purpose-chapter { position: absolute; inset: 112px 0 52px; display: grid; grid-template-columns: minmax(0,.8fr) minmax(560px,1fr); gap: clamp(56px,7vw,112px); align-items: center; }
.purpose-copy { align-self: center; }.purpose-meta { display: flex; padding-top: 17px; border-top: 1px solid var(--line); align-items: center; justify-content: space-between; }.purpose-meta > span { color: var(--steel); font-size: .62rem; letter-spacing: .08em; }
.purpose-copy h2 { max-width: 720px; margin: clamp(42px,5vw,70px) 0 28px; font-size: clamp(3.1rem,5.2vw,5.8rem); font-weight: 300; line-height: .94; letter-spacing: -.065em; }.purpose-copy > p { max-width: 515px; margin: 0; color: #696d70; font-size: .96rem; line-height: 1.68; }
.purpose-scene { position: relative; height: min(650px,72vh); overflow: hidden; border: 1px solid var(--line); border-radius: clamp(34px,4vw,58px); background: #ecece7; box-shadow: 0 35px 90px rgba(18,21,23,.08); perspective: 1000px; }
.scene-caption { position: absolute; z-index: 8; top: 25px; right: 28px; left: 28px; display: flex; padding-bottom: 14px; border-bottom: 1px solid rgba(16,18,20,.14); justify-content: space-between; }.scene-caption span { color: var(--blue); font-size: .55rem; letter-spacing: .11em; }.scene-caption strong { font-size: .6rem; font-weight: 600; }
.factory-grid,.vision-grid { position: absolute; inset: 0; opacity: .38; background-image: linear-gradient(rgba(16,18,20,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(16,18,20,.08) 1px,transparent 1px); background-size: 46px 46px; mask-image: linear-gradient(to bottom,black,transparent 92%); }
.factory-floor { position: absolute; top: 31%; right: 8%; bottom: 16%; left: 8%; border: 1px solid rgba(26,77,140,.22); background: linear-gradient(135deg,#f8f8f4,#d9dcd9); transform: rotateX(58deg) rotateZ(-14deg); box-shadow: 28px 32px 0 rgba(18,23,27,.08); }
.machine { position: absolute; z-index: 3; width: 104px; height: 150px; border: 1px solid #879097; background: linear-gradient(135deg,#f4f5f3 0 48%,#c3c8c8 49% 100%); box-shadow: 13px 18px 0 #8d9597; transform: skewY(-5deg); }.machine::before { position: absolute; top: 19px; right: 13px; left: 13px; height: 58px; border: 1px solid #496275; background: #18232b; content: ''; }.machine i { position: absolute; right: 16px; bottom: 17px; left: 16px; height: 38px; border: 1px solid #7b8589; background: #e7e8e5; }.machine b { position: absolute; top: 7px; right: 9px; width: 6px; height: 6px; border-radius: 50%; background: #2b77bb; box-shadow: 0 0 0 4px rgba(43,119,187,.15); }
.machine-left { top: 31%; left: 16%; }.machine-center { top: 24%; left: 42%; width: 125px; height: 188px; }.machine-right { top: 36%; right: 13%; width: 92px; height: 132px; }
.conveyor { position: absolute; z-index: 4; right: 12%; bottom: 21%; left: 15%; display: flex; height: 44px; border: 1px solid #8a9293; background: #bcc1c0; transform: skewY(-5deg); }.conveyor i { flex: 1; border-right: 1px solid #8b9292; }
.factory-piece { position: absolute; z-index: 5; width: 32px; height: 22px; border: 1px solid #0c315a; background: var(--blue); transform: rotate(-6deg); box-shadow: 5px 7px 0 rgba(12,49,90,.28); }.piece-1 { bottom: 28%; left: 25%; }.piece-2 { bottom: 25%; left: 49%; }.piece-3 { right: 22%; bottom: 22%; }
.scene-steps { position: absolute; z-index: 8; right: 25px; bottom: 24px; left: 25px; display: flex; align-items: center; gap: 10px; }.scene-steps span { display: flex; align-items: center; gap: 6px; color: #555b5e; font-size: .54rem; text-transform: uppercase; white-space: nowrap; }.scene-steps b { color: var(--blue); font-weight: 500; }.scene-steps i { height: 1px; background: #afb3b2; flex: 1; }
.vision-scene { color: white; background: #151a1e; }.vision-scene .scene-caption { border-color: rgba(255,255,255,.16); }.vision-scene .scene-caption span { color: #9ac6f6; }.vision-grid { opacity: .2; background-image: linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.1) 1px,transparent 1px); }
.vision-horizon { position: absolute; right: -10%; bottom: 17%; left: -10%; height: 55%; border-top: 1px solid rgba(154,198,246,.28); background: linear-gradient(to bottom,rgba(26,77,140,.12),transparent); transform: perspective(500px) rotateX(58deg); transform-origin: bottom; }
.vision-platform { position: absolute; z-index: 2; width: 170px; height: 72px; border: 1px solid rgba(154,198,246,.42); background: #24313a; transform: skewY(-8deg); box-shadow: 13px 16px 0 rgba(7,11,14,.48); }.platform-1 { bottom: 25%; left: 9%; }.platform-2 { bottom: 34%; left: 36%; width: 190px; }.platform-3 { right: 8%; bottom: 45%; width: 155px; }.vision-platform i { position: absolute; top: -18px; right: 8px; bottom: 18px; left: 8px; border: 1px solid rgba(154,198,246,.28); background: #1c252c; }.vision-platform b { position: absolute; right: 0; bottom: -17px; left: 13px; height: 17px; background: #0b0f12; }
.vision-column { position: absolute; z-index: 4; display: flex; width: 138px; min-height: 105px; padding: 15px; border: 1px solid rgba(255,255,255,.2); border-radius: 14px; flex-direction: column; background: rgba(20,27,32,.9); box-shadow: 0 18px 34px rgba(0,0,0,.3); }.vision-column span { color: #9ac6f6; font-size: .52rem; }.vision-column strong { margin-top: auto; font-size: .76rem; text-transform: uppercase; }.vision-column small { margin-top: 6px; color: rgba(255,255,255,.52); font-size: .53rem; }.column-1 { bottom: 19%; left: 11%; }.column-2 { bottom: 30%; left: 39%; }.column-3 { right: 10%; bottom: 41%; }
.vision-beam { position: absolute; z-index: 3; top: 28%; right: 12%; left: 13%; height: 2px; background: rgba(154,198,246,.24); transform: rotate(-12deg); transform-origin: left; }.vision-beam i { display: block; width: 72%; height: 2px; background: #9ac6f6; box-shadow: 0 0 13px rgba(154,198,246,.5); }.vision-mark { position: absolute; z-index: 7; right: 28px; bottom: 23px; color: rgba(255,255,255,.66); font-size: .57rem; letter-spacing: .12em; }.vision-mark span { color: #9ac6f6; }
.purpose-progress { position: absolute; right: 0; bottom: 21px; left: 0; display: flex; align-items: center; gap: 12px; color: var(--steel); font-size: .54rem; letter-spacing: .08em; }.purpose-progress > i { height: 1px; background: var(--line); flex: 1; }.purpose-progress b { display: block; width: 100%; height: 2px; background: var(--blue); transform: scaleX(0); transform-origin: left; }
@media (max-width:850px) { .purpose-narrative { height: auto; }.purpose-sticky { position: relative; height: auto; padding-top: 92px; padding-bottom: 94px; overflow: visible; }.purpose-chapter { position: relative; inset: auto; grid-template-columns: 1fr; gap: 48px; }.purpose-chapter + .purpose-chapter { margin-top: 105px; }.purpose-scene { height: 600px; }.vision-chapter { opacity: 1 !important; visibility: visible !important; transform: none !important; }.purpose-progress { display: none; } }
@media (max-width:600px) { .purpose-copy h2 { font-size: clamp(2.8rem,13vw,4rem); }.purpose-scene { height: 520px; border-radius: 28px; }.machine { transform: scale(.72) skewY(-5deg); transform-origin: bottom left; }.machine-left { left: 5%; }.machine-center { left: 33%; }.machine-right { right: -1%; }.scene-caption strong { display: none; }.scene-steps { gap: 5px; }.scene-steps span { font-size: .42rem; }.scene-steps i { display: none; }.vision-platform { transform: scale(.72) skewY(-8deg); transform-origin: bottom left; }.platform-1 { left: 2%; }.platform-2 { left: 26%; }.platform-3 { right: -8%; }.vision-column { width: 106px; min-height: 92px; padding: 11px; }.column-1 { left: 4%; }.column-2 { left: 34%; }.column-3 { right: 3%; } }
</style>
