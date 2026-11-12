<template>
  <section ref="root" class="product-stage">
    <div class="shell product-stage-head">
      <p class="section-kicker">Productos</p>
      <h2>Tres sistemas.<br><span>Una misma precisión.</span></h2>
      <p>Cada capítulo se detiene para revelar cómo está pensado el producto, desde su arquitectura hasta su integración en planta.</p>
    </div>

    <div class="product-sequences">
      <ProductSequenceChapter v-for="(story, index) in productStories" :key="story.id" :story="story" :index="index" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { productStories } from '~/data/productStories'

gsap.registerPlugin(ScrollTrigger)

const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  ctx = gsap.context(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo('.product-stage-head > *',
      { y: 34, autoAlpha: 0, filter: 'blur(12px)' },
      {
        y: 0,
        autoAlpha: 1,
        filter: 'blur(0px)',
        stagger: .04,
        ease: 'none',
        scrollTrigger: { trigger: '.product-stage-head', start: 'top 84%', end: 'top 54%', scrub: .65 },
      },
    )
  }, root.value ?? undefined)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.product-stage { position: relative; overflow: clip; background: var(--paper); }
.product-stage-head { display: grid; min-height: 92svh; padding-top: clamp(120px, 14vw, 190px); padding-bottom: 100px; grid-template-columns: .52fr 1.05fr .58fr; gap: 52px; align-items: center; }
.product-stage-head h2 { margin: 0; font-size: clamp(3rem, 6.2vw, 6.4rem); font-weight: 300; line-height: .92; letter-spacing: -.06em; }
.product-stage-head h2 span { color: var(--steel); }
.product-stage-head > p:last-child { max-width: 360px; margin: 0; color: #62676b; line-height: 1.65; }
.product-sequences { position: relative; }
@media (max-width: 900px) {
  .product-stage-head { min-height: auto; padding-top: 100px; padding-bottom: 80px; grid-template-columns: 1fr; gap: 26px; }
  .product-stage-head > p:last-child { max-width: 510px; }
}
@media (max-width: 520px) { .product-stage-head { padding-top: 86px; padding-bottom: 66px; } }
</style>
