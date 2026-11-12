<template>
  <section ref="root" class="principles-stage dark-section">
    <div class="principles-sticky shell">
      <div class="principles-heading">
        <p class="section-kicker light">Principios</p>
        <h2>La calidad no es una instancia. <span>Es la forma de recorrer el trabajo.</span></h2>
        <p>Cuatro criterios que permanecen presentes desde la primera conversación hasta la entrega.</p>
      </div>

      <div class="principle-deck">
        <article v-for="item in principles" :key="item.index" class="principle-card">
          <div><span>{{ item.index }}</span><i /></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.copy }}</p>
          <small>MAN-SER / {{ item.index }}</small>
        </article>
      </div>

      <div class="deck-progress" aria-hidden="true"><span>01</span><b /><span>04</span><i /></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const principles = [
  { index: '01', title: 'Calidad', copy: 'Atención sobre el proceso completo, sus interfaces y cada detalle que sostiene el resultado.' },
  { index: '02', title: 'Compromiso', copy: 'Responsabilidad con el proyecto, sus tiempos y las personas que depositan confianza en nuestro trabajo.' },
  { index: '03', title: 'Innovación', copy: 'Mejora práctica guiada por problemas reales, conocimiento aplicado y decisiones que agregan valor.' },
  { index: '04', title: 'Trabajo en equipo', copy: 'Información compartida entre disciplinas para construir soluciones más claras, robustas y fabricables.' },
]

const root = ref<HTMLElement | null>(null)
let context: gsap.Context | undefined

onMounted(() => {
  if (!root.value) return
  gsap.registerPlugin(ScrollTrigger)
  context = gsap.context(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.principle-card')
      gsap.set(cards, { xPercent: 112, rotate: 2, autoAlpha: 1 })
      gsap.set(cards[0]!, { xPercent: 0, rotate: 0 })

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.value,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      })

      cards.slice(1).forEach((card, index) => {
        const previous = cards[index]!
        const at = index + 0.72
        timeline
          .to(previous, { xPercent: -14, scale: 0.96, duration: 0.58, ease: 'power2.inOut' }, at)
          .to(card, { xPercent: 0, rotate: 0, duration: 0.72, ease: 'power2.inOut' }, at)
          .to(previous, { autoAlpha: 0, duration: 0.24, ease: 'power1.out' }, at + 0.5)
      })

      timeline.to('.deck-progress i', { scaleX: 1, duration: cards.length, ease: 'none' }, 0)
    })
    return () => media.revert()
  }, root.value)
})

onBeforeUnmount(() => context?.revert())
</script>

<style scoped>
.principles-stage { position: relative; height: 430svh; }
.principles-sticky {
  position: sticky; top: 0; display: grid; height: 100svh; padding-top: 128px; padding-bottom: 48px;
  grid-template-columns: .75fr 1fr; gap: clamp(65px, 9vw, 150px); align-items: center; overflow: hidden;
}
.principles-heading h2 {
  max-width: 660px; margin: 30px 0 25px; font-size: clamp(3rem, 5.6vw, 5.9rem);
  font-weight: 300; line-height: .94; letter-spacing: -.06em;
}
.principles-heading h2 span { color: rgba(255,255,255,.42); }
.principles-heading > p:last-child { max-width: 430px; margin: 0; color: rgba(255,255,255,.52); line-height: 1.65; }
.principle-deck { position: relative; height: min(600px, 70vh); }
.principle-card {
  position: absolute; inset: 0; display: flex; padding: clamp(35px, 4vw, 58px);
  border: 1px solid rgba(255,255,255,.16); border-radius: clamp(32px, 4vw, 60px);
  flex-direction: column; overflow: hidden; background: #191d20;
  box-shadow: 0 40px 100px rgba(0,0,0,.42); transform-origin: left center; isolation: isolate;
}
.principle-card::before {
  position: absolute; z-index: -1; inset: 0; border-radius: inherit;
  background: linear-gradient(145deg, rgba(255,255,255,.055), transparent 48%); content: '';
}
.principle-card > div { display: flex; align-items: center; gap: 12px; color: rgba(255,255,255,.47); font-size: .64rem; }
.principle-card > div i { height: 1px; background: rgba(255,255,255,.18); flex: 1; }
.principle-card h3 { margin: auto 0 24px; font-size: clamp(3.2rem, 6vw, 6rem); font-weight: 300; line-height: .92; letter-spacing: -.06em; }
.principle-card > p { max-width: 470px; margin: 0; color: rgba(255,255,255,.6); line-height: 1.7; }
.principle-card small { margin-top: 40px; color: rgba(255,255,255,.28); font-size: .58rem; letter-spacing: .1em; }
.deck-progress { position: absolute; right: 0; bottom: 24px; left: 0; display: flex; align-items: center; gap: 10px; color: rgba(255,255,255,.4); font-size: .58rem; }
.deck-progress b { height: 1px; background: rgba(255,255,255,.16); flex: 1; }
.deck-progress i { position: absolute; right: 24px; bottom: -1px; left: 24px; height: 2px; background: #83b2e8; transform: scaleX(0); transform-origin: left center; }

@media (max-width: 850px) {
  .principles-sticky { padding-top: 100px; grid-template-columns: 1fr; grid-template-rows: auto 1fr; gap: 38px; }
  .principles-heading h2 { max-width: 620px; margin: 20px 0 0; font-size: clamp(2.6rem, 8vw, 4.8rem); }
  .principles-heading > p:last-child { display: none; }
  .principle-deck { height: auto; min-height: 48vh; }
  .deck-progress { display: none; }
}
@media (max-width: 560px) {
  .principles-stage { height: 390svh; }
  .principles-sticky { padding-top: 86px; padding-bottom: 18px; gap: 25px; }
  .principles-heading h2 { font-size: clamp(2.35rem, 11vw, 3.5rem); }
  .principle-card { padding: 28px; border-radius: 30px; }
  .principle-card h3 { font-size: clamp(2.8rem, 15vw, 4.4rem); }
  .principle-card > p { font-size: .8rem; }
}
</style>
