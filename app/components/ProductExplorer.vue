<template>
  <section ref="root" class="product-explorer dark-section">
    <div class="shell explorer-grid">
      <div class="explorer-nav">
        <p class="section-kicker light">Línea de productos</p>
        <div role="tablist" aria-label="Seleccionar producto">
          <button
            v-for="(product, index) in products"
            :id="`product-tab-${product.id}`"
            :key="product.id"
            type="button"
            role="tab"
            :aria-selected="active === index"
            :aria-controls="`product-panel-${product.id}`"
            :class="{ active: active === index }"
            @click="select(index)"
          >
            <span>0{{ index + 1 }}</span>
            {{ product.shortName }}
          </button>
        </div>
      </div>

      <div
        :id="`product-panel-${current.id}`"
        ref="panel"
        class="explorer-panel"
        role="tabpanel"
        :aria-labelledby="`product-tab-${current.id}`"
        @pointermove="tilt"
        @pointerleave="resetTilt"
      >
        <div ref="depth" class="product-depth">
          <div class="depth-disc" />
          <img :src="current.hero" :alt="current.name" loading="lazy" decoding="async">
          <span class="depth-mark">MAN-SER</span>
        </div>
        <div ref="copy" class="explorer-copy">
          <h2>{{ current.name }}</h2>
          <p>{{ current.summary }}</p>
          <div class="product-highlights">
            <span v-for="highlight in current.highlights" :key="highlight">{{ highlight }}</span>
          </div>
          <a :href="`#${current.id}`" class="detail-link">Explorar producto <PhArrowDown :size="16" /></a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { PhArrowDown } from '@phosphor-icons/vue'
import { gsap } from 'gsap'
import { products } from '~/data/products'

const root = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const depth = ref<HTMLElement | null>(null)
const copy = ref<HTMLElement | null>(null)
const active = ref(0)
const current = computed(() => products[active.value]!)
let xTo: ReturnType<typeof gsap.quickTo> | undefined
let yTo: ReturnType<typeof gsap.quickTo> | undefined

onMounted(() => {
  if (!depth.value || window.matchMedia('(pointer: coarse)').matches) return
  xTo = gsap.quickTo(depth.value, 'rotationY', { duration: .55, ease: 'power3.out' })
  yTo = gsap.quickTo(depth.value, 'rotationX', { duration: .55, ease: 'power3.out' })
})

const select = async (index: number) => {
  if (index === active.value) return
  active.value = index
  await nextTick()
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo(depth.value, { autoAlpha: 0, scale: .93, rotationY: -6 }, { autoAlpha: 1, scale: 1, rotationY: 0, duration: .75 })
    .fromTo(copy.value?.children ?? [], { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .55, stagger: .06 }, '-=.45')
}

const tilt = (event: PointerEvent) => {
  if (!panel.value || !xTo || !yTo) return
  const rect = panel.value.getBoundingClientRect()
  xTo(gsap.utils.mapRange(rect.left, rect.right, -4, 4, event.clientX))
  yTo(gsap.utils.mapRange(rect.top, rect.bottom, 4, -4, event.clientY))
}
const resetTilt = () => { xTo?.(0); yTo?.(0) }
</script>

<style scoped>
.product-explorer { padding: 150px 0; overflow: hidden; }
.explorer-grid { display: grid; max-width: 100%; grid-template-columns: minmax(220px, .58fr) minmax(0, 1.42fr); gap: 80px; }
.explorer-nav { min-width: 0; }
.explorer-nav [role="tablist"] { display: flex; margin-top: 60px; flex-direction: column; border-top: 1px solid var(--light-line); }
.explorer-nav button { display: flex; padding: 22px 0; border: 0; border-bottom: 1px solid var(--light-line); align-items: baseline; gap: 18px; color: rgba(255,255,255,.42); background: none; font-size: 1rem; text-align: left; cursor: pointer; transition: color .3s; }
.explorer-nav button span { width: 22px; font-size: .62rem; }
.explorer-nav button.active, .explorer-nav button:hover { color: white; }
.explorer-panel { min-width: 0; }
.product-depth { position: relative; display: grid; min-height: 580px; overflow: hidden; border-radius: 52px; place-items: center; background: #24272a; transform-style: preserve-3d; perspective: 1100px; }
.product-depth::before { position: absolute; inset: 0; opacity: .22; background-image: linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px); background-size: 80px 80px; content: ""; }
.depth-disc { position: absolute; width: 480px; height: 480px; border: 1px solid rgba(255,255,255,.18); border-radius: 50%; background: radial-gradient(circle, rgba(26,77,140,.5), rgba(26,77,140,.04) 70%); transform: translateZ(-40px); }
.product-depth img { position: relative; z-index: 2; width: 82%; max-height: 500px; object-fit: contain; filter: drop-shadow(0 42px 34px rgba(0,0,0,.38)); transform: translateZ(48px); }
.depth-mark { position: absolute; right: 24px; bottom: 22px; color: rgba(255,255,255,.2); font-size: .62rem; letter-spacing: .18em; }
.explorer-copy { display: grid; margin-top: 38px; grid-template-columns: 1.1fr .9fr; gap: 30px; }
.explorer-copy h2 { margin: 0; font-size: clamp(2.1rem, 4vw, 4rem); font-weight: 300; line-height: 1; letter-spacing: -.045em; }
.explorer-copy > p { margin: 0; color: rgba(255,255,255,.55); line-height: 1.65; }
.product-highlights { display: flex; gap: 7px; grid-column: 1 / -1; flex-wrap: wrap; }
.product-highlights span { padding: 8px 13px; border: 1px solid var(--light-line); border-radius: 999px; color: rgba(255,255,255,.65); font-size: .68rem; }
.detail-link { display: flex; grid-column: 1 / -1; align-items: center; gap: 8px; font-size: .78rem; }
@media (max-width: 920px) {
  .product-explorer { padding: 105px 0; }
  .explorer-grid { grid-template-columns: minmax(0, 1fr); gap: 48px; }
  .explorer-nav [role="tablist"] { width: 100%; margin-top: 30px; flex-direction: row; overflow-x: auto; scrollbar-width: none; }
  .explorer-nav button { min-width: max-content; max-width: 85vw; padding-right: 24px; border-bottom: 1px solid var(--light-line); }
  .product-depth { min-height: 470px; border-radius: 34px; }
}
@media (max-width: 600px) {
  .product-depth { width: 100%; min-height: 360px; border-radius: 26px; }
  .depth-disc { width: 310px; height: 310px; }
  .explorer-copy { grid-template-columns: 1fr; }
  .product-highlights, .detail-link { grid-column: auto; }
  .explorer-copy h2 { overflow-wrap: anywhere; }
}
</style>
