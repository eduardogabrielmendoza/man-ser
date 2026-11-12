<template>
  <div ref="root" class="legal-page">
    <section class="legal-hero dark-section">
      <div class="legal-hero__grid" aria-hidden="true" />
      <div class="shell legal-hero__inner">
        <div class="legal-hero__copy">
          <p class="section-kicker light">{{ kicker }}</p>
          <h1>{{ title }}</h1>
          <p>{{ summary }}</p>
        </div>
        <div class="legal-hero__meta">
          <span>MAN-SER / {{ code }}</span>
          <strong>{{ sections.length.toString().padStart(2, '0') }}</strong>
          <small>secciones</small>
        </div>
        <div class="legal-hero__bottom">
          <span>Última actualización</span><strong>{{ updated }}</strong><i><b class="reading-bar" /></i><span>Deslice para leer</span>
        </div>
      </div>
    </section>

    <main class="legal-sheet">
      <div class="shell legal-layout">
        <aside class="legal-index" aria-label="Índice del documento">
          <p>En este documento</p>
          <nav>
            <a v-for="section in sections" :key="section.id" :href="`#${section.id}`">
              <span>{{ section.number }}</span>{{ section.title }}
            </a>
          </nav>
          <NuxtLink to="/contacto" class="legal-contact">¿Necesita ayuda?<strong>Contactar a MAN-SER ↗</strong></NuxtLink>
        </aside>

        <article class="legal-content">
          <header>
            <p>Lectura clara / Alcance concreto</p>
            <h2>{{ introduction }}</h2>
          </header>
          <section v-for="section in sections" :id="section.id" :key="section.id" class="legal-section">
            <div class="legal-section__number">{{ section.number }}</div>
            <div>
              <h3>{{ section.title }}</h3>
              <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
              <ul v-if="section.bullets">
                <li v-for="bullet in section.bullets" :key="bullet">{{ bullet }}</li>
              </ul>
              <p v-if="section.note" class="legal-note">
                {{ section.note }}
                <a v-if="section.noteHref" :href="section.noteHref" target="_blank" rel="noreferrer">Abrir referencia oficial ↗</a>
              </p>
            </div>
          </section>
          <footer class="legal-close">
            <span>Fin del documento</span>
            <p>Si algo no resulta claro, conversemos.</p>
            <a href="mailto:man-ser@man-ser.com.ar">man-ser@man-ser.com.ar ↗</a>
          </footer>
        </article>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { LegalSection } from '~/data/legal'

defineProps<{
  kicker: string
  title: string
  code: string
  summary: string
  introduction: string
  updated: string
  sections: LegalSection[]
}>()

const root = ref<HTMLElement | null>(null)
let context: gsap.Context | undefined

onMounted(() => {
  if (!root.value) return
  gsap.registerPlugin(ScrollTrigger)
  context = gsap.context(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.legal-hero__copy > *, .legal-hero__meta', { y: 30, autoAlpha: 0, filter: 'blur(9px)', duration: .9, stagger: .06, ease: 'power3.out' })
      gsap.from('.legal-section', { y: 42, autoAlpha: 0, stagger: .05, ease: 'power2.out', scrollTrigger: { trigger: '.legal-content', start: 'top 80%' } })
      gsap.to('.reading-bar', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom bottom', scrub: .25 } })
    })
    return () => media.revert()
  }, root.value)
})
onBeforeUnmount(() => context?.revert())
</script>

<style scoped>
.legal-page { background: var(--paper); }.legal-hero { position: relative; min-height: 82svh; overflow: hidden; }.legal-hero__grid { position: absolute; inset: 0; opacity: .16; background-image: linear-gradient(rgba(255,255,255,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.13) 1px,transparent 1px); background-size: 76px 76px; mask-image: linear-gradient(to bottom,black,transparent 92%); }.legal-hero__inner { position: relative; display: grid; min-height: 82svh; padding-top: 150px; padding-bottom: 44px; grid-template-columns: 1fr auto; grid-template-rows: 1fr auto; gap: 50px; align-items: end; }.legal-hero__copy h1 { max-width: 1050px; margin: 32px 0 28px; font-size: clamp(4rem,8.7vw,10rem); font-weight: 300; line-height: .84; letter-spacing: -.075em; text-wrap: balance; }.legal-hero__copy > p:last-child { max-width: 630px; margin: 0; color: rgba(255,255,255,.62); font-size: clamp(.94rem,1.15vw,1.12rem); line-height: 1.65; }.legal-hero__meta { align-self: center; display: flex; min-width: 170px; flex-direction: column; align-items: flex-end; }.legal-hero__meta span,.legal-hero__meta small { color: rgba(255,255,255,.4); font-size: .58rem; letter-spacing: .1em; text-transform: uppercase; }.legal-hero__meta strong { margin: 16px 0 2px; font-size: clamp(4rem,7vw,8rem); font-weight: 250; line-height: .8; letter-spacing: -.08em; }.legal-hero__bottom { grid-column: 1/-1; display: grid; grid-template-columns: auto auto 1fr auto; gap: 15px; align-items: center; color: rgba(255,255,255,.42); font-size: .58rem; letter-spacing: .08em; text-transform: uppercase; }.legal-hero__bottom strong { color: rgba(255,255,255,.78); font-weight: 500; }.legal-hero__bottom > i { height: 1px; overflow: hidden; background: rgba(255,255,255,.16); }.reading-bar { display: block; width: 100%; height: 100%; background: #9ac6f6; transform: scaleX(0); transform-origin: left; }
.legal-sheet { position: relative; z-index: 2; margin-top: -1px; padding: clamp(95px,11vw,160px) 0 130px; border-radius: clamp(38px,5vw,72px) clamp(38px,5vw,72px) 0 0; background: var(--paper); }.legal-layout { display: grid; grid-template-columns: minmax(230px,.52fr) minmax(0,1.48fr); gap: clamp(70px,10vw,170px); align-items: start; }.legal-index { position: sticky; top: 120px; padding-top: 18px; border-top: 1px solid var(--line); }.legal-index > p { margin: 0 0 22px; color: var(--blue); font-size: .63rem; letter-spacing: .1em; text-transform: uppercase; }.legal-index nav { display: flex; flex-direction: column; }.legal-index nav a { display: grid; grid-template-columns: 30px 1fr; padding: 9px 0; color: #707477; font-size: .68rem; line-height: 1.35; transition: color .25s,transform .3s var(--ease); }.legal-index nav a span { color: #a0a4a5; font-size: .56rem; }.legal-index nav a:hover { color: var(--onyx); transform: translateX(5px); }.legal-contact { display: flex; margin-top: 36px; padding: 18px; border: 1px solid var(--line); border-radius: 17px; flex-direction: column; color: #777b7d; font-size: .6rem; }.legal-contact strong { margin-top: 8px; color: var(--onyx); font-size: .72rem; font-weight: 550; }
.legal-content > header { padding-bottom: clamp(70px,8vw,115px); }.legal-content > header > p { margin: 0 0 28px; color: var(--blue); font-size: .65rem; letter-spacing: .11em; text-transform: uppercase; }.legal-content > header h2 { max-width: 970px; margin: 0; font-size: clamp(2.8rem,5vw,5.9rem); font-weight: 300; line-height: .98; letter-spacing: -.06em; }.legal-section { display: grid; padding: clamp(42px,5vw,70px) 0; border-top: 1px solid var(--line); grid-template-columns: 90px 1fr; gap: 28px; scroll-margin-top: 110px; }.legal-section__number { padding-top: 8px; color: var(--blue); font-size: .65rem; letter-spacing: .08em; }.legal-section h3 { max-width: 760px; margin: 0 0 27px; font-size: clamp(2rem,3.3vw,3.85rem); font-weight: 350; line-height: 1; letter-spacing: -.052em; }.legal-section p { max-width: 790px; margin: 0 0 18px; color: #5f6467; font-size: .94rem; line-height: 1.72; }.legal-section ul { display: grid; max-width: 790px; margin: 30px 0 18px; padding: 0; border-top: 1px solid var(--line); list-style: none; }.legal-section li { position: relative; padding: 14px 10px 14px 30px; border-bottom: 1px solid var(--line); color: #4e5356; font-size: .82rem; line-height: 1.55; }.legal-section li::before { position: absolute; top: 20px; left: 4px; width: 6px; height: 6px; border-radius: 50%; background: var(--blue); content: ''; }.legal-section .legal-note { margin-top: 28px; padding: 18px 20px; border-left: 2px solid var(--blue); color: #4e5963; background: #edf2f7; font-size: .75rem; }.legal-note a { display: block; width: max-content; margin-top: 10px; color: var(--blue); font-weight: 600; }.legal-close { margin-top: 70px; padding: 42px; border-radius: 30px; color: white; background: var(--blue); }.legal-close span { color: rgba(255,255,255,.58); font-size: .58rem; letter-spacing: .1em; text-transform: uppercase; }.legal-close p { max-width: 650px; margin: 48px 0 24px; font-size: clamp(2.3rem,4vw,4.6rem); font-weight: 300; line-height: .97; letter-spacing: -.055em; }.legal-close a { font-size: .8rem; }
@media(max-width:900px){.legal-hero__inner{grid-template-columns:1fr}.legal-hero__meta{display:none}.legal-layout{grid-template-columns:1fr}.legal-index{position:relative;top:auto}.legal-index nav{display:grid;grid-template-columns:1fr 1fr;gap:0 30px}.legal-content>header{padding-top:20px}}
@media(max-width:600px){.legal-hero{min-height:76svh}.legal-hero__inner{min-height:76svh;padding-top:120px}.legal-hero__copy h1{font-size:clamp(3.7rem,17vw,5.8rem)}.legal-hero__bottom{grid-template-columns:auto 1fr}.legal-hero__bottom strong{justify-self:end}.legal-hero__bottom>i{grid-column:1/-1}.legal-hero__bottom>span:last-child{display:none}.legal-sheet{padding-top:76px}.legal-index nav{grid-template-columns:1fr}.legal-section{grid-template-columns:1fr;gap:16px}.legal-section__number{padding:0}.legal-section h3{font-size:clamp(2.2rem,10vw,3.2rem)}.legal-close{padding:29px;border-radius:25px}}
</style>
