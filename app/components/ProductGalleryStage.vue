<template>
  <section ref="root" class="gallery-stage" :class="{ inverse }" :aria-labelledby="`${product.id}-gallery-title`">
    <div class="shell gallery-shell">
      <header class="gallery-heading">
        <p class="section-kicker">Ficha técnica 0{{ index + 1 }}</p>
        <div><h2 :id="`${product.id}-gallery-title`">Más de una vista.<br><span>Una solución completa.</span></h2><p>{{ product.description }}</p></div>
      </header>
      <div class="viewer-layout">
        <div class="image-viewer" tabindex="0" :aria-label="`Galería de ${product.name}. Use las flechas para cambiar de imagen.`" @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
          <Transition :name="direction > 0 ? 'image-next' : 'image-prev'">
            <img :key="currentImage.src" :src="currentImage.src" :alt="currentImage.alt" loading="lazy" decoding="async">
          </Transition>
          <div class="viewer-topline"><span>{{ product.shortName }}</span><strong>{{ counter }}</strong></div>
          <div class="viewer-controls">
            <button type="button" :aria-label="`Vista anterior de ${product.name}`" @click="step(-1)"><PhArrowLeft :size="20" /></button>
            <div class="viewer-progress" aria-hidden="true"><i :style="{ transform: `scaleX(${(active + 1) / product.images.length})` }" /></div>
            <button type="button" :aria-label="`Vista siguiente de ${product.name}`" @click="step(1)"><PhArrowRight :size="20" /></button>
          </div>
        </div>
        <aside class="product-specification">
          <div class="spec-intro"><p>{{ product.summary }}</p><ul class="highlight-list"><li v-for="highlight in product.highlights" :key="highlight">{{ highlight }}</li></ul></div>
          <div class="capability-list">
            <article v-for="(capability, capabilityIndex) in product.capabilities" :key="capability.title">
              <div class="capability-title"><span>0{{ capabilityIndex + 1 }}</span><h3>{{ capability.title }}</h3></div>
              <ul><li v-for="item in capability.items" :key="item">{{ item }}</li></ul>
            </article>
          </div>
          <ArrowLink to="/contacto" label="Consultar una configuración" />
        </aside>
      </div>
      <nav class="thumbnail-rail" :aria-label="`Vistas de ${product.name}`">
        <button v-for="(image, imageIndex) in product.images" :key="image.src" type="button" :class="{ active: imageIndex === active }" :aria-current="imageIndex === active ? 'true' : undefined" :aria-label="`Mostrar ${image.alt}`" @click="goTo(imageIndex)">
          <img :src="image.src" alt="" loading="lazy" decoding="async"><span>{{ String(imageIndex + 1).padStart(2, '0') }}</span>
        </button>
      </nav>
    </div>
  </section>
</template>

<script setup lang="ts">
import { PhArrowLeft, PhArrowRight } from '@phosphor-icons/vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Product } from '~/types/site'
gsap.registerPlugin(ScrollTrigger)
const props = defineProps<{ product: Product; index: number; inverse?: boolean }>()
const root = ref<HTMLElement | null>(null)
const active = ref(0)
const direction = ref(1)
const touchStartX = ref(0)
let ctx: gsap.Context | undefined
const currentImage = computed(() => props.product.images[active.value] ?? props.product.images[0]!)
const counter = computed(() => `${String(active.value + 1).padStart(2, '0')} / ${String(props.product.images.length).padStart(2, '0')}`)
const preloadNeighbor = () => {
  if (!import.meta.client || props.product.images.length < 2) return
  const next = props.product.images[(active.value + 1) % props.product.images.length]
  const previous = props.product.images[(active.value - 1 + props.product.images.length) % props.product.images.length]
  ;[next, previous].forEach((image) => { if (image) { const preload = new Image(); preload.src = image.src } })
}
const goTo = (index: number) => { if (index !== active.value) { direction.value = index > active.value ? 1 : -1; active.value = index; preloadNeighbor() } }
const step = (amount: number) => { direction.value = amount; active.value = (active.value + amount + props.product.images.length) % props.product.images.length; preloadNeighbor() }
const onTouchStart = (event: TouchEvent) => { touchStartX.value = event.changedTouches[0]?.clientX ?? 0 }
const onTouchEnd = (event: TouchEvent) => { const distance = (event.changedTouches[0]?.clientX ?? touchStartX.value) - touchStartX.value; if (Math.abs(distance) > 45) step(distance < 0 ? 1 : -1) }
onMounted(() => {
  preloadNeighbor()
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(root.value, { y: 72, clipPath: 'inset(0 4.5% 0 4.5% round 58px 58px 0 0)' }, { y: 0, clipPath: 'inset(0 0% 0 0% round 0px)', ease: 'none', scrollTrigger: { trigger: root.value, start: 'top 94%', end: 'top 18%', scrub: .7, invalidateOnRefresh: true } })
      gsap.fromTo('.gallery-heading > *, .product-specification > *, .thumbnail-rail', { y: 34, autoAlpha: 0, filter: 'blur(10px)' }, { y: 0, autoAlpha: 1, filter: 'blur(0px)', stagger: .035, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top 68%', end: 'top 26%', scrub: .7 } })
    })
    return () => mm.revert()
  }, root.value ?? undefined)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.gallery-stage{position:relative;z-index:2;min-height:100svh;padding:clamp(110px,12vw,170px) 0 94px;overflow:clip;color:var(--onyx);background:var(--paper);transform-origin:center top}.gallery-stage.inverse{background:#efefeb}.gallery-heading{display:grid;margin-bottom:70px;grid-template-columns:.48fr 1.2fr;gap:clamp(45px,7vw,110px);align-items:start}.gallery-heading h2{max-width:850px;margin:0;font-size:clamp(3rem,5.7vw,5.8rem);font-weight:300;line-height:.94;letter-spacing:-.058em}.gallery-heading h2 span{color:var(--steel)}.gallery-heading>div>p{max-width:590px;margin:26px 0 0;color:#62676b;line-height:1.65}.viewer-layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(330px,.7fr);gap:clamp(34px,5.5vw,86px);align-items:stretch}.image-viewer{position:relative;min-height:clamp(520px,63vw,760px);overflow:hidden;border:1px solid rgba(16,18,20,.1);border-radius:clamp(28px,3.5vw,52px);background:#f5f5f2;box-shadow:0 32px 85px rgba(16,18,20,.07);isolation:isolate}.image-viewer>img{position:absolute;inset:0;width:100%;height:100%;padding:clamp(46px,6vw,82px);object-fit:contain}.viewer-topline{position:absolute;z-index:4;top:26px;right:28px;left:28px;display:flex;justify-content:space-between;color:rgba(16,18,20,.48);font-size:.63rem;font-weight:650;letter-spacing:.085em;text-transform:uppercase}.viewer-topline strong{color:var(--onyx);font-weight:650;font-variant-numeric:tabular-nums}.viewer-controls{position:absolute;z-index:4;right:25px;bottom:24px;left:25px;display:flex;align-items:center;gap:12px}.viewer-controls button{display:grid;width:48px;height:48px;padding:0;border:1px solid rgba(16,18,20,.16);border-radius:50%;place-items:center;color:var(--onyx);background:rgba(250,250,247,.75);backdrop-filter:blur(12px);cursor:pointer;transition:color .25s ease,background .25s ease,transform .35s var(--ease)}.viewer-controls button:hover{color:white;background:var(--blue);transform:scale(1.05)}.viewer-progress{height:2px;overflow:hidden;background:rgba(16,18,20,.14);flex:1}.viewer-progress i{display:block;width:100%;height:100%;background:var(--blue);transform-origin:left center;transition:transform .65s var(--ease)}.product-specification{display:flex;min-width:0;padding:18px 0 7px;flex-direction:column}.spec-intro>p{margin:0;font-size:clamp(1.45rem,2vw,2.1rem);font-weight:300;line-height:1.2;letter-spacing:-.035em}.highlight-list{display:flex;margin:24px 0 0;padding:0;flex-wrap:wrap;gap:7px;list-style:none}.highlight-list li{padding:8px 11px;border:1px solid var(--line);border-radius:999px;color:#62676b;font-size:.62rem}.capability-list{margin-top:auto}.capability-list article{padding:25px 0;border-top:1px solid var(--line)}.capability-title{display:grid;grid-template-columns:35px 1fr;align-items:baseline}.capability-title span{color:var(--blue);font-size:.62rem}.capability-title h3{margin:0;font-size:1.08rem;font-weight:500}.capability-list ul{display:grid;margin:17px 0 0 35px;padding:0;grid-template-columns:1fr 1fr;gap:9px 20px;list-style:none}.capability-list li{position:relative;padding-left:11px;color:#686d70;font-size:.7rem;line-height:1.45}.capability-list li::before{position:absolute;top:.55em;left:0;width:3px;height:3px;border-radius:50%;background:var(--blue);content:''}.product-specification :deep(.arrow-link){margin-top:22px}.thumbnail-rail{display:flex;margin-top:34px;padding-bottom:6px;gap:9px;overflow-x:auto;scrollbar-width:thin;scrollbar-color:rgba(16,18,20,.25) transparent}.thumbnail-rail button{position:relative;width:92px;height:68px;padding:0;overflow:hidden;border:1px solid transparent;border-radius:13px;background:#f5f5f2;opacity:.58;flex:0 0 auto;cursor:pointer;transition:opacity .3s ease,border-color .3s ease,transform .35s var(--ease)}.thumbnail-rail button:hover,.thumbnail-rail button.active{border-color:var(--blue);opacity:1;transform:translateY(-2px)}.thumbnail-rail img{width:100%;height:100%;padding:4px;object-fit:contain}.thumbnail-rail span{position:absolute;right:4px;bottom:4px;display:grid;min-width:21px;height:17px;padding:0 4px;border-radius:8px;place-items:center;color:white;background:rgba(16,18,20,.72);font-size:.52rem}.image-next-enter-active,.image-next-leave-active,.image-prev-enter-active,.image-prev-leave-active{transition:opacity .48s ease,transform .72s var(--ease),filter .5s ease}.image-next-leave-active,.image-prev-leave-active{position:absolute}.image-next-enter-from{opacity:0;filter:blur(8px);transform:translateX(7%)}.image-next-leave-to{opacity:0;filter:blur(8px);transform:translateX(-5%)}.image-prev-enter-from{opacity:0;filter:blur(8px);transform:translateX(-7%)}.image-prev-leave-to{opacity:0;filter:blur(8px);transform:translateX(5%)}@media(max-width:960px){.gallery-heading{grid-template-columns:1fr;gap:26px}.viewer-layout{grid-template-columns:1fr}.image-viewer{min-height:min(690px,78vw)}.product-specification{min-height:500px}}@media(max-width:620px){.gallery-stage{min-height:auto;padding:92px 0 74px}.gallery-heading{margin-bottom:42px}.gallery-heading h2{font-size:clamp(2.55rem,12vw,4rem)}.gallery-heading>div>p{margin-top:20px;font-size:.84rem}.viewer-layout{gap:36px}.image-viewer{min-height:min(480px,108vw);border-radius:28px}.image-viewer>img{padding:52px 22px 72px}.viewer-topline{top:18px;right:18px;left:18px}.viewer-controls{right:14px;bottom:13px;left:14px}.viewer-controls button{width:44px;height:44px}.product-specification{min-height:0;padding:0}.capability-list{margin-top:50px}.capability-list ul{grid-template-columns:1fr}.thumbnail-rail{width:calc(100vw - 14px)}}@media(prefers-reduced-motion:reduce){.image-next-enter-active,.image-next-leave-active,.image-prev-enter-active,.image-prev-leave-active{transition:none}}
</style>
