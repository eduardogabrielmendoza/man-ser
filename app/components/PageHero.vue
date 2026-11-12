<template>
  <section class="page-hero dark-section">
    <div ref="media" class="page-hero-media">
      <img :src="image" :alt="imageAlt" loading="eager" decoding="async" fetchpriority="high">
    </div>
    <div class="page-hero-scrim" />
    <div ref="content" class="page-hero-content shell">
      <p class="section-kicker light">{{ kicker }}</p>
      <h1>{{ title }}</h1>
      <p>{{ lede }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
defineProps<{ kicker: string, title: string, lede: string, image: string, imageAlt: string }>()
const media = ref<HTMLElement | null>(null)
const content = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return
  ctx = gsap.context(() => {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(media.value, { scale: 1.08, duration: 1.5 })
      .from(content.value?.children ?? [], { y: 50, autoAlpha: 0, stagger: 0.09, duration: 0.9 }, '-=1.05')
    gsap.to(media.value, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: media.value, start: 'top top', end: 'bottom top', scrub: true },
    })
  })
})
onBeforeUnmount(() => ctx?.revert())
</script>
