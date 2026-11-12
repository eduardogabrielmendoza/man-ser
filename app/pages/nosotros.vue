<template>
  <div ref="page" class="about-page">
    <div class="hero-cover-stack">
      <ImmersivePageHero
        kicker="Nosotros"
        title="Industria hecha por personas"
        accent="que conocen la industria."
        lede="MAN-SER integra diseño, fabricación y experiencia de planta para construir relaciones y soluciones duraderas."
        image="/images/nosotros/nosotros_header.png"
        image-alt="Integrante del equipo MAN-SER"
        target="#manera"
        cue="Conocer nuestra manera"
      />
      <section class="about-intro editorial-intro">
        <div class="shell">
          <p class="section-kicker intro-reveal">Una mirada integral</p>
          <p class="intro-copy intro-reveal">
            Escuchar antes de diseñar. Entender antes de fabricar.
            <span>Cada solución nace del diálogo entre el oficio, la ingeniería y la realidad del proceso.</span>
          </p>
          <div class="intro-facts">
            <span class="intro-reveal"><strong>01</strong> equipo conectado</span>
            <span class="intro-reveal"><strong>03</strong> momentos: entender, diseñar, hacer</span>
            <span class="intro-reveal"><strong>360°</strong> mirada sobre el desafío</span>
          </div>
        </div>
      </section>
    </div>

    <div id="manera"><AboutStoryStage /></div>
    <AboutPrinciplesStage />

    <div class="purpose-cover-stack">
      <PurposeNarrative />

      <section class="quality-cover dark-section">
        <div class="shell quality-grid">
          <div class="quality-copy quality-reveal">
            <p class="section-kicker light">Gestión de calidad</p>
            <h2>Mejora continua aplicada a <span>cada etapa.</span></h2>
            <p>El compromiso con la calidad orienta nuestros procesos, la revisión del trabajo y la búsqueda permanente de mejores resultados.</p>
            <ArrowLink to="/contacto" label="Conocer al equipo" />
          </div>

          <div class="quality-system quality-reveal" aria-label="Sistema de gestión de calidad ISO 9001:2015">
            <div class="system-grid" aria-hidden="true" />
            <div class="quality-orbit" aria-hidden="true"><i /><i /><i /><i /></div>

            <div class="quality-core">
              <small>Sistema de gestión</small>
              <strong>ISO 9001</strong>
              <span>2015</span>
            </div>

            <div class="system-node node-1"><span>01</span><strong>Relevar</strong><small>Entrada verificada</small></div>
            <div class="system-node node-2"><span>02</span><strong>Planificar</strong><small>Criterio definido</small></div>
            <div class="system-node node-3"><span>03</span><strong>Controlar</strong><small>Proceso trazable</small></div>
            <div class="system-node node-4"><span>04</span><strong>Mejorar</strong><small>Ciclo continuo</small></div>

            <div class="certificate-strip">
              <div><span>Certificación</span><strong>ID 9105078948</strong></div>
              <img src="/images/inicio/certificacion.png" alt="Certificación TÜV Rheinland ISO 9001:2015" loading="lazy" decoding="async">
            </div>
          </div>
        </div>
      </section>
    </div>

    <ClientRail />
  </div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const page = ref<HTMLElement | null>(null)
let context: gsap.Context | undefined

useSeoMeta({
  title: 'Nosotros',
  description: 'Conozca MAN-SER, su equipo, sus principios y la capacidad industrial que integra diseño y fabricación en Córdoba, Argentina.',
  ogTitle: 'Nosotros | MAN-SER',
  ogDescription: 'Industria hecha por personas que conocen la industria.',
})

onMounted(() => {
  if (!page.value) return
  gsap.registerPlugin(ScrollTrigger)
  context = gsap.context(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const reveal = (selector: string, trigger: string, start: string, end: string) => gsap.fromTo(selector,
        { y: 35, autoAlpha: 0, filter: 'blur(11px)' },
        { y: 0, autoAlpha: 1, filter: 'blur(0px)', stagger: 0.04, ease: 'none', scrollTrigger: { trigger, start, end, scrub: 0.72, invalidateOnRefresh: true } },
      )

      reveal('.intro-reveal', '.about-intro', 'top 82%', 'top 48%')
      reveal('.quality-reveal', '.quality-cover', 'top 78%', 'top 35%')

      gsap.fromTo('.quality-cover',
        { y: 80, clipPath: 'inset(0 4% 0 4% round 64px 64px 0 0)' },
        { y: 0, clipPath: 'inset(0 0% 0 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.quality-cover', start: 'top 94%', end: 'top 16%', scrub: 0.7, invalidateOnRefresh: true } },
      )
      gsap.to('.quality-orbit', { rotate: 120, ease: 'none', scrollTrigger: { trigger: '.quality-cover', start: 'top bottom', end: 'bottom top', scrub: 1 } })
      gsap.from('.system-node', { scale: 0.84, autoAlpha: 0, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: '.quality-system', start: 'top 78%' } })
    })
    return () => media.revert()
  }, page.value)
})

onBeforeUnmount(() => context?.revert())
</script>

<style scoped>
.about-page { overflow: clip; background: var(--paper); }
.hero-cover-stack { position: relative; background: var(--paper); }
.hero-cover-stack :deep(.immersive-hero) { position: sticky; top: 0; }
.about-intro { position: relative; z-index: 2; padding-bottom: 90px; border-radius: 58px 58px 0 0; box-shadow: 0 -18px 60px rgba(15,18,20,.06); }
.intro-facts { display: grid; margin-top: 90px; padding-top: 26px; border-top: 1px solid var(--line); grid-template-columns: repeat(3,1fr); gap: 30px; color: #686d70; font-size: .72rem; }
.intro-facts span { display: flex; align-items: baseline; gap: 12px; }
.intro-facts strong { color: var(--onyx); font-size: 2.3rem; font-weight: 300; letter-spacing: -.05em; }

.purpose-cover-stack { position: relative; background: var(--paper); }

.quality-cover { position: relative; z-index: 2; display: flex; min-height: 100svh; align-items: center; background: var(--blue); transform-origin: center top; }
.quality-grid { display: grid; padding: 120px 0; grid-template-columns: minmax(0, .9fr) minmax(560px, 1fr); gap: clamp(60px, 7vw, 110px); align-items: center; }
.quality-copy h2 { max-width: 760px; margin: 35px 0 27px; font-size: clamp(3.2rem, 5.6vw, 6rem); font-weight: 300; line-height: .93; letter-spacing: -.06em; }
.quality-copy h2 span { color: rgba(255,255,255,.48); }
.quality-copy > p:nth-of-type(2) { max-width: 530px; margin: 0 0 32px; color: rgba(255,255,255,.68); line-height: 1.68; }
.quality-copy :deep(.arrow-link-icon) { color: var(--blue); background: white; }

.quality-system { position: relative; aspect-ratio: 1.08; overflow: hidden; border: 1px solid rgba(255,255,255,.24); border-radius: 46px; background: rgba(9,34,67,.24); box-shadow: 0 35px 90px rgba(8,31,61,.18); }
.system-grid { position: absolute; inset: 0; opacity: .28; background-image: linear-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px); background-size: 54px 54px; mask-image: radial-gradient(circle, black, transparent 76%); }
.quality-orbit { position: absolute; inset: 19%; border: 1px solid rgba(255,255,255,.25); border-radius: 50%; }
.quality-orbit::before, .quality-orbit::after { position: absolute; border: 1px solid rgba(255,255,255,.13); border-radius: 50%; content: ''; }
.quality-orbit::before { inset: -20%; }
.quality-orbit::after { inset: 19%; }
.quality-orbit i { position: absolute; width: 9px; height: 9px; border: 2px solid #9ac6f6; border-radius: 50%; background: var(--blue); box-shadow: 0 0 0 7px rgba(154,198,246,.09); }
.quality-orbit i:nth-child(1) { top: -5px; left: 50%; }
.quality-orbit i:nth-child(2) { top: 50%; right: -5px; }
.quality-orbit i:nth-child(3) { bottom: -5px; left: 50%; }
.quality-orbit i:nth-child(4) { top: 50%; left: -5px; }
.quality-core { position: absolute; z-index: 2; top: 50%; left: 50%; display: flex; width: 190px; height: 190px; border: 1px solid rgba(255,255,255,.36); border-radius: 50%; align-items: center; justify-content: center; flex-direction: column; color: var(--blue); background: white; box-shadow: 0 20px 50px rgba(7,25,48,.2); transform: translate(-50%,-50%); }
.quality-core small { font-size: .58rem; letter-spacing: .1em; text-transform: uppercase; }
.quality-core strong { margin-top: 10px; font-size: 1.8rem; font-weight: 500; letter-spacing: -.05em; }
.quality-core span { font-size: .75rem; }
.system-node { position: absolute; z-index: 3; display: grid; width: 150px; min-height: 82px; grid-template-columns: 28px 1fr; padding: 14px; border: 1px solid rgba(255,255,255,.25); border-radius: 14px; background: rgba(14,56,103,.84); backdrop-filter: blur(12px); }
.system-node span { grid-row: 1 / 3; color: #9ac6f6; font-size: .6rem; }
.system-node strong { font-size: .72rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }
.system-node small { margin-top: 5px; color: rgba(255,255,255,.55); font-size: .56rem; }
.node-1 { top: 8%; left: 7%; }
.node-2 { top: 8%; right: 7%; }
.node-3 { right: 7%; bottom: 19%; }
.node-4 { bottom: 19%; left: 7%; }
.certificate-strip { position: absolute; right: 22px; bottom: 20px; left: 22px; display: flex; height: 58px; padding: 7px 8px 7px 16px; border-top: 1px solid rgba(255,255,255,.18); align-items: center; justify-content: space-between; gap: 18px; }
.certificate-strip div { display: flex; flex-direction: column; }
.certificate-strip span { color: rgba(255,255,255,.5); font-size: .55rem; letter-spacing: .09em; text-transform: uppercase; }
.certificate-strip strong { margin-top: 4px; font-size: .68rem; font-weight: 500; }
.certificate-strip img { width: 145px; height: 44px; border-radius: 7px; object-fit: cover; object-position: left center; }

@media (max-width: 1050px) {
  .quality-grid { grid-template-columns: 1fr; }
  .quality-system { width: min(680px, 100%); justify-self: center; }
}
@media (max-width: 850px) {
  .hero-cover-stack :deep(.immersive-hero) { position: relative; top: auto; }
  .about-intro { border-radius: 30px 30px 0 0; }
}
@media (max-width: 620px) {
  .about-intro { padding-bottom: 74px; }
  .intro-facts { grid-template-columns: 1fr; margin-top: 54px; }
  .intro-facts strong { font-size: 2rem; }
  .quality-grid { padding: 95px 0; }
  .quality-copy h2 { font-size: clamp(2.8rem, 12vw, 4rem); }
  .quality-system { aspect-ratio: .82; border-radius: 28px; }
  .quality-core { width: 140px; height: 140px; }
  .quality-core strong { font-size: 1.35rem; }
  .quality-orbit { inset: 25% 15%; }
  .system-node { width: 122px; min-height: 70px; grid-template-columns: 22px 1fr; padding: 11px; }
  .node-1 { top: 5%; left: 5%; }
  .node-2 { top: 5%; right: 5%; }
  .node-3 { right: 5%; bottom: 15%; }
  .node-4 { bottom: 15%; left: 5%; }
  .certificate-strip { right: 10px; bottom: 8px; left: 10px; }
  .certificate-strip img { width: 100px; }
}
</style>
