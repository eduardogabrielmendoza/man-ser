<template>
  <div ref="page" class="contact-page">
    <div class="hero-cover-stack">
      <ImmersivePageHero
        kicker="Contacto"
        title="Una buena solución comienza"
        accent="con una conversación."
        lede="Ingeniería, fabricación y servicio para convertir una necesidad de planta en un próximo paso concreto."
        image="/images/contacto/contacto_header.png"
        image-alt="Equipo de MAN-SER trabajando en una solución"
        target="#contacto"
        cue="Iniciar una consulta"
      />

      <section id="contacto" class="contact-intro cover-panel">
        <div class="shell contact-intro__grid">
          <p class="eyebrow reveal-item">Punto de partida</p>
          <div class="contact-intro__copy">
            <h2 class="reveal-item">
              No hace falta llegar con la solución.
              <span>Alcanza con contarnos el desafío.</span>
            </h2>
            <p class="reveal-item">
              Nuestro equipo releva la necesidad, identifica restricciones y propone
              un camino posible antes de fabricar.
            </p>
          </div>
        </div>

        <div class="shell conversation-paths">
          <a href="#consulta" class="conversation-path reveal-item">
            <span>01</span><strong>Necesito un producto</strong>
            <small>Lavado, protección o transporte de viruta.</small><i>↘</i>
          </a>
          <a href="#consulta" class="conversation-path reveal-item">
            <span>02</span><strong>Necesito un servicio</strong>
            <small>Corte, mecanizado, plegado o fabricación.</small><i>↘</i>
          </a>
          <a href="#consulta" class="conversation-path reveal-item">
            <span>03</span><strong>Tengo un desafío singular</strong>
            <small>Diseño, adaptación o mejora de proceso.</small><i>↘</i>
          </a>
        </div>
      </section>
    </div>

    <div class="contact-map-stack">
      <section id="consulta" class="contact-workspace">
        <div class="shell contact-workspace__grid">
          <aside class="contact-aside">
            <p class="eyebrow">Canal directo</p>
            <h2>La consulta llega al equipo que puede resolverla.</h2>
            <p class="contact-aside__lede">
              Contanos el contexto, la pieza o el proceso. Cuanto más claro sea el punto
              de partida, más precisa será nuestra primera respuesta.
            </p>

            <div class="contact-direct">
              <a :href="`mailto:${contact.email}`">
                <span>Correo</span><strong>{{ contact.email }}</strong><i>↗</i>
              </a>
              <a :href="`tel:${primaryPhone.replace(/\s/g, '')}`">
                <span>Teléfono</span><strong>{{ primaryPhone }}</strong><i>↗</i>
              </a>
              <div><span>Horario</span><strong>{{ contact.hours }}</strong></div>
            </div>
          </aside>

          <div class="contact-form-panel"><ContactForm /></div>
        </div>
      </section>

      <section class="map-journey">
        <div class="map-stage" aria-labelledby="map-title">
          <div class="map-stage__map">
          <iframe
            title="Ubicación de MAN-SER"
            src="https://www.google.com/maps?q=2+de+Septiembre+4724,+Cordoba,+Argentina&output=embed"
            width="100%" height="100%" style="border: 0" loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
          <div class="map-stage__shade" />
          </div>

          <div class="shell map-stage__content">
            <p class="eyebrow">Planta industrial / Córdoba</p>
            <h2 id="map-title">Donde la ingeniería se vuelve materia.</h2>
            <a class="address-card"
              href="https://maps.google.com/?q=2+de+Septiembre+4724,+Cordoba,+Argentina"
              target="_blank" rel="noreferrer">
              <span>Cómo llegar</span>
              <strong>{{ contact.address }}<br>{{ contact.city }}</strong><i>↗</i>
            </a>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { contact } from '~/data/site'

const page = ref<HTMLElement | null>(null)
const primaryPhone = contact.phones[0] ?? ''
let context: gsap.Context | undefined

useSeoMeta({
  title: 'Contacto | MAN-SER',
  description: 'Converse con MAN-SER sobre productos, servicios y soluciones industriales a medida.',
})

onMounted(() => {
  if (!page.value) return
  gsap.registerPlugin(ScrollTrigger)
  context = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('.reveal-item').forEach((element) => {
      gsap.from(element, {
        y: 42, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      })
    })

    gsap.from('.contact-form-panel', {
      y: 90, clipPath: 'inset(12% 0 0 0 round 46px)', opacity: 0, ease: 'power3.out',
      scrollTrigger: {
        trigger: '.contact-workspace', start: 'top 72%', end: 'top 28%', scrub: 0.8,
      },
    })

  }, page.value)
})

onBeforeUnmount(() => context?.revert())
</script>

<style scoped>
.contact-page { background: var(--paper); }
.hero-cover-stack { position: relative; }
.hero-cover-stack :deep(.immersive-hero) { position: sticky; top: 0; }
.cover-panel {
  position: relative; z-index: 2; margin-top: -1px;
  border-radius: clamp(36px, 5vw, 82px) clamp(36px, 5vw, 82px) 0 0;
}
.contact-intro {
  min-height: 104svh; padding: clamp(100px, 14vw, 190px) 0 clamp(80px, 9vw, 130px);
  background: var(--paper);
}
.contact-intro__grid {
  display: grid; grid-template-columns: .38fr 1fr; gap: clamp(38px, 8vw, 130px);
}
.contact-intro__copy h2 {
  margin: 0; max-width: 1100px; font-size: clamp(3rem, 6.6vw, 7.7rem);
  font-weight: 400; letter-spacing: -.068em; line-height: .94;
}
.contact-intro__copy h2 span { display: block; color: #9da0a2; }
.contact-intro__copy > p {
  max-width: 550px; margin: 50px 0 0 auto; color: #676b6e;
  font-size: clamp(1rem, 1.25vw, 1.2rem); line-height: 1.6;
}
.conversation-paths {
  display: grid; grid-template-columns: repeat(3, 1fr);
  margin-top: clamp(80px, 13vw, 170px); border-block: 1px solid var(--line);
}
.conversation-path {
  position: relative; display: grid; min-height: 245px; padding: 30px;
  border-right: 1px solid var(--line); color: var(--onyx); text-decoration: none;
  transition: color 300ms ease, background-color 300ms ease;
}
.conversation-path:last-child { border-right: 0; }
.conversation-path:hover { color: var(--paper); background: var(--onyx); }
.conversation-path span, .conversation-path small {
  color: #8a8e91; font-size: .72rem; letter-spacing: .08em; text-transform: uppercase;
}
.conversation-path strong {
  align-self: end; max-width: 290px; font-size: clamp(1.45rem, 2vw, 2.15rem);
  font-weight: 400; letter-spacing: -.04em; line-height: 1.08;
}
.conversation-path small { margin-top: 12px; line-height: 1.5; text-transform: none; }
.conversation-path i {
  position: absolute; right: 30px; top: 27px; font-size: 1.15rem;
  font-style: normal; transition: transform 300ms ease;
}
.conversation-path:hover i { transform: translate(5px, 5px); }
.contact-map-stack { position: relative; overflow: clip; background: var(--paper); }
.contact-workspace {
  position: relative; z-index: 1; display: flex; min-height: 100svh; align-items: center;
  padding: 110px 0 68px; background: #eeeee9;
}
.contact-workspace__grid {
  display: grid; grid-template-columns: minmax(0, .78fr) minmax(520px, 1fr);
  gap: clamp(60px, 7vw, 110px); align-items: center;
}
.contact-aside { position: relative; }
.contact-aside h2 {
  margin: 28px 0 22px; max-width: 570px; font-size: clamp(2.8rem, 4.5vw, 5.3rem);
  font-weight: 400; letter-spacing: -.065em; line-height: .93;
}
.contact-aside__lede {
  max-width: 500px; margin: 0; color: #696d6f; font-size: 1rem; line-height: 1.6;
}
.contact-direct { margin-top: clamp(38px, 5vw, 68px); border-top: 1px solid #cfd0cc; }
.contact-direct > * {
  position: relative; display: grid; grid-template-columns: 92px 1fr auto; gap: 18px;
  padding: 18px 0; border-bottom: 1px solid #cfd0cc; color: var(--onyx); text-decoration: none;
}
.contact-direct span {
  color: #878b8d; font-size: .7rem; letter-spacing: .07em; text-transform: uppercase;
}
.contact-direct strong { font-size: .88rem; font-weight: 500; }
.contact-direct i { font-style: normal; transition: transform 250ms ease; }
.contact-direct a:hover i { transform: translate(4px, -4px); }
.contact-form-panel {
  overflow: hidden; border-radius: clamp(30px, 3.3vw, 52px); background: var(--paper);
  box-shadow: 0 32px 90px rgba(19, 22, 24, .08);
}
.map-journey { position: relative; z-index: 2; min-height: 100svh; background: #182027; }
.map-stage {
  position: relative; min-height: 100svh; overflow: hidden;
  color: var(--paper); background: #182027;
}
.map-stage__map, .map-stage__shade { position: absolute; inset: 0; }
.map-stage__map iframe {
  display: block; filter: grayscale(1) contrast(1.03) brightness(.58); transform: scale(1.025); transform-origin: center;
}
.map-stage__shade {
  pointer-events: none;
  background: linear-gradient(90deg, rgba(10,15,19,.88), rgba(10,15,19,.32) 58%, rgba(10,15,19,.06)),
    linear-gradient(0deg, rgba(10,15,19,.72), transparent 50%);
}
.map-stage__content {
  position: relative; display: flex; min-height: 100svh; flex-direction: column;
  justify-content: center; padding-top: 110px; padding-bottom: 70px;
}
.map-stage__content .eyebrow { color: #b8d4f2; }
.map-stage h2 {
  max-width: 930px; margin: 40px 0 0; font-size: clamp(3.7rem, 7vw, 8.5rem);
  font-weight: 400; letter-spacing: -.07em; line-height: .9;
}
.address-card {
  position: absolute; right: 0; bottom: 70px; display: grid; width: min(390px, 32vw);
  min-height: 190px; grid-template-columns: 1fr auto; padding: 28px;
  border: 1px solid rgba(255,255,255,.24); border-radius: 30px; color: var(--paper);
  background: rgba(12,16,19,.66); backdrop-filter: blur(18px); text-decoration: none;
  transition: background-color 280ms ease, transform 280ms ease;
}
.address-card:hover { background: rgba(12,16,19,.86); transform: translateY(-5px); }
.address-card span { font-size: .68rem; letter-spacing: .1em; text-transform: uppercase; }
.address-card strong { align-self: end; font-size: 1.03rem; font-weight: 400; line-height: 1.5; }
.address-card i { grid-column: 2; grid-row: 1 / 3; font-size: 1.3rem; font-style: normal; }

@media (max-width: 980px) {
  .hero-cover-stack :deep(.immersive-hero) { position: relative; top: auto; }
  .contact-intro__grid, .contact-workspace__grid { grid-template-columns: 1fr; }
  .contact-intro__grid { gap: 55px; }
  .contact-intro__copy > p { margin-left: 0; }
  .contact-workspace__grid { gap: 60px; }
  .contact-workspace { display: block; min-height: auto; }
}
@media (max-width: 760px) {
  .contact-intro { min-height: auto; padding: 90px 0 70px; }
  .contact-intro__copy h2 { font-size: clamp(2.9rem, 13.5vw, 4.7rem); }
  .contact-intro__copy > p { margin-top: 32px; }
  .conversation-paths { grid-template-columns: 1fr; margin-top: 70px; }
  .conversation-path { min-height: 190px; border-right: 0; border-bottom: 1px solid var(--line); padding: 24px 0; }
  .conversation-path:last-child { border-bottom: 0; }
  .conversation-path i { right: 0; }
  .contact-workspace { padding: 95px 0 70px; }
  .contact-aside h2 { font-size: clamp(3.1rem, 13vw, 4.5rem); }
  .contact-direct > * { grid-template-columns: 74px minmax(0, 1fr) auto; }
  .contact-direct strong { overflow-wrap: anywhere; }
  .contact-form-panel { border-radius: 28px; }
  .map-journey { min-height: 100svh; }
  .map-stage, .map-stage__content { min-height: 100svh; }
  .map-stage__content { justify-content: flex-start; padding-top: 110px; }
  .map-stage h2 { font-size: clamp(3.4rem, 14vw, 5rem); }
  .address-card { right: var(--gutter); bottom: 28px; left: var(--gutter); width: auto; min-height: 155px; }
}
</style>
