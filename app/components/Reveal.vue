<template>
  <div ref="root" class="reveal"><slot /></div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !root.value) return
  ctx = gsap.context(() => {
    gsap.from(root.value, {
      y: 44,
      autoAlpha: 0,
      duration: 0.95,
      ease: 'power3.out',
      scrollTrigger: { trigger: root.value, start: 'top 88%', once: true },
    })
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>
