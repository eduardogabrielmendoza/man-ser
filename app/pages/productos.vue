<template>
  <div ref="page" class="products-page">
    <div class="hero-cover-stack">
      <ProductsHero />
      <section class="products-intro editorial-intro">
        <div class="shell">
          <p class="section-kicker intro-reveal">Catálogo industrial</p>
          <p class="intro-copy intro-reveal">No presentamos una ficha aislada. <span>Mostramos cómo cada sistema se construye, se mueve y se integra a la planta.</span></p>
          <div class="intro-legend">
            <span class="intro-reveal"><i>01</i> Explore la secuencia</span>
            <span class="intro-reveal"><i>02</i> Lea cada decisión</span>
            <span class="intro-reveal"><i>03</i> Revise todas las vistas</span>
          </div>
        </div>
      </section>
    </div>

    <section id="catalogo" class="catalog-heading">
      <div class="shell catalog-heading-grid">
        <p class="section-kicker catalog-reveal">Tres sistemas</p>
        <h2 class="catalog-reveal">El producto se entiende <span>en movimiento.</span></h2>
        <p class="catalog-reveal">Cada capítulo se detiene mientras desplaza la secuencia completa. La información cambia con el equipo para revelar arquitectura, control e integración.</p>
      </div>
    </section>

    <div class="product-journey">
      <article v-for="(entry, index) in catalog" :key="entry.story.id" class="product-chapter">
        <ProductSequenceChapter :id="entry.product.id" :story="entry.story" :index="index" :show-link="false" />
        <ProductGalleryStage :product="entry.product" :index="index" :inverse="index % 2 === 1" />
      </article>
    </div>

    <section class="cta-panel products-cta">
      <div class="cta-panel-inner shell">
        <p class="section-kicker light cta-reveal">Proyecto especial</p>
        <div class="cta-reveal">
          <h2>¿Su proceso pide otra configuración?</h2>
          <p>Estudiamos las condiciones reales de trabajo para desarrollar un equipo adaptado a la pieza, al flujo y a su planta.</p>
          <ArrowLink to="/contacto" label="Consultar al equipo" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { productStories } from '~/data/productStories'
import { products } from '~/data/products'
gsap.registerPlugin(ScrollTrigger)
const page = ref<HTMLElement | null>(null)
const catalog = productStories.map((story) => {
  const product = products.find(item => item.id === story.productId)
  if (!product) throw new Error(`No existe el producto ${story.productId}`)
  return { story, product }
})
let ctx: gsap.Context | undefined
useSeoMeta({ title: 'Productos industriales', description: 'Explore en movimiento las máquinas lavadoras, los extractores de viruta, las cintas transportadoras y los protectores telescópicos MAN-SER.', ogTitle: 'Productos industriales MAN-SER', ogDescription: 'Ingeniería industrial explicada a través del movimiento, sus decisiones técnicas y cada vista del producto.' })
onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const reveal = (selector: string, trigger: string, start: string, end: string) => {
        gsap.fromTo(selector, { y: 34, autoAlpha: 0, filter: 'blur(11px)' }, { y: 0, autoAlpha: 1, filter: 'blur(0px)', stagger: .04, ease: 'none', scrollTrigger: { trigger, start, end, scrub: .7, invalidateOnRefresh: true } })
      }
      reveal('.intro-reveal', '.products-intro', 'top 82%', 'top 48%')
      reveal('.catalog-reveal', '.catalog-heading', 'top 83%', 'top 50%')
      reveal('.cta-reveal', '.products-cta', 'top 86%', 'top 58%')
    })
    return () => mm.revert()
  }, page.value ?? undefined)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.products-page{overflow:clip;background:var(--paper)}.hero-cover-stack{position:relative;background:var(--paper)}.hero-cover-stack :deep(.products-hero){position:sticky;top:0}.products-intro{position:relative;z-index:2;padding-bottom:92px;border-radius:58px 58px 0 0;box-shadow:0 -18px 60px rgba(15,18,20,.06)}.intro-legend{display:grid;margin-top:92px;padding-top:25px;border-top:1px solid var(--line);grid-template-columns:repeat(3,1fr);gap:28px;color:#686d70;font-size:.72rem}.intro-legend span{display:flex;gap:14px;align-items:center}.intro-legend i{color:var(--blue);font-size:.63rem;font-style:normal;letter-spacing:.08em}.catalog-heading{position:relative;z-index:2;padding:clamp(115px,13vw,180px) 0 90px;scroll-margin-top:90px;background:var(--paper)}.catalog-heading-grid{display:grid;grid-template-columns:.48fr 1.08fr .5fr;gap:clamp(40px,6vw,90px);align-items:end}.catalog-heading h2{margin:0;font-size:clamp(3.1rem,6vw,6.2rem);font-weight:300;line-height:.93;letter-spacing:-.059em}.catalog-heading h2 span{color:var(--steel)}.catalog-heading p:last-child{margin:0;color:#62676b;line-height:1.68}.product-journey{position:relative}.product-chapter{position:relative}.products-cta{position:relative;z-index:3}.products-cta h2{max-width:900px}.products-cta p{margin:30px 0 34px}@media(max-width:900px){.hero-cover-stack :deep(.products-hero){position:relative;top:auto}.products-intro{border-radius:30px 30px 0 0}.catalog-heading-grid{grid-template-columns:1fr;gap:26px}.catalog-heading p:last-child{max-width:520px}}@media(max-width:620px){.products-intro{padding-bottom:76px}.intro-legend{grid-template-columns:1fr;margin-top:54px}.catalog-heading{padding:92px 0 66px}.catalog-heading h2{font-size:clamp(2.7rem,12.5vw,4.25rem)}.products-cta p{margin-top:24px}}
</style>
