<template>
  <section ref="root" class="sequence-chapter" :aria-labelledby="`${story.id}-title`">
    <div class="sequence-shell shell">
      <div ref="visual" class="sequence-visual" :class="{ ready: canvasReady }">
        <img class="sequence-poster" :src="story.poster" :alt="story.name" decoding="async">
        <canvas ref="canvas" role="img" :aria-label="`${story.name}, vista rotativa controlada por desplazamiento`" />

        <div class="visual-index" aria-hidden="true"><span>0{{ index + 1 }}</span><i /><span>03</span></div>
        <div class="sequence-status" aria-hidden="true">
          <span>Deslice para explorar</span>
          <strong>{{ String(currentFrame + 1).padStart(3, '0') }} / {{ String(story.frameCount).padStart(3, '0') }}</strong>
        </div>
        <div class="sequence-progress" aria-hidden="true">
          <i v-for="stepIndex in 3" :key="stepIndex"><b :style="progressStyle(stepIndex - 1)" /></i>
        </div>
      </div>

      <div class="sequence-copy">
        <div class="product-identity">
          <p class="product-overline">{{ story.shortName }}</p>
          <h3 :id="`${story.id}-title`">{{ story.name }}</h3>
          <p>{{ story.summary }}</p>
        </div>

        <div class="detail-window" aria-live="polite">
          <article v-for="(step, stepIndex) in story.steps" :key="step.title" :class="{ active: activeStep === stepIndex }" :aria-hidden="activeStep !== stepIndex">
            <span>0{{ stepIndex + 1 }} — {{ step.label }}</span>
            <h4>{{ step.title }}</h4>
            <p>{{ step.description }}</p>
            <small>{{ step.specification }}</small>
          </article>
        </div>

        <ArrowLink v-if="showLink" :to="`/productos#${story.productId}`" label="Conocer el sistema" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ProductStory } from '~/data/productStories'

gsap.registerPlugin(ScrollTrigger)

const props = withDefaults(defineProps<{ story: ProductStory; index: number; showLink?: boolean }>(), { showLink: true })
const root = ref<HTMLElement | null>(null)
const visual = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const activeStep = ref(0)
const currentFrame = ref(0)
const progress = ref(0)
const canvasReady = ref(false)

let ctx: gsap.Context | undefined
let observer: IntersectionObserver | undefined
let resizeObserver: ResizeObserver | undefined
let scrollTween: gsap.core.Tween | undefined
let preloadCancelled = false
let preloadCursor = 0
let preloadPromise: Promise<void> | undefined
let targetFrame = 0
let frameDirectory = 'desktop'
const frames: Array<HTMLImageElement | undefined> = []
const pending = new Map<number, Promise<HTMLImageElement | undefined>>()

const progressStyle = (stepIndex: number) => ({
  transform: `scaleX(${Math.min(1, Math.max(0, progress.value * 3 - stepIndex))})`,
})

const frameUrl = (index: number) => `${props.story.sequence}/${frameDirectory}/frame-${String(index).padStart(3, '0')}.webp`

const loadFrame = (index: number) => {
  if (frames[index]) return Promise.resolve(frames[index])
  const queued = pending.get(index)
  if (queued) return queued

  const request = new Promise<HTMLImageElement | undefined>((resolve) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      frames[index] = image
      pending.delete(index)
      if (index === targetFrame || !canvasReady.value) renderFrame()
      resolve(image)
    }
    image.onerror = () => { pending.delete(index); resolve(undefined) }
    image.src = frameUrl(index)
  })
  pending.set(index, request)
  return request
}

const nearestLoadedFrame = () => {
  if (frames[targetFrame]) return frames[targetFrame]
  for (let offset = 1; offset < props.story.frameCount; offset += 1) {
    const before = frames[targetFrame - offset]
    const after = frames[targetFrame + offset]
    if (before) return before
    if (after) return after
  }
  return undefined
}

const renderFrame = () => {
  const image = nearestLoadedFrame()
  const surface = visual.value
  const target = canvas.value
  if (!image || !surface || !target) return
  const bounds = surface.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const width = Math.max(1, Math.round(bounds.width * dpr))
  const height = Math.max(1, Math.round(bounds.height * dpr))
  if (target.width !== width || target.height !== height) { target.width = width; target.height = height }
  const context = target.getContext('2d')
  if (!context) return
  context.clearRect(0, 0, width, height)
  context.fillStyle = '#f4f4f1'
  context.fillRect(0, 0, width, height)
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight)
  const imageWidth = image.naturalWidth * scale
  const imageHeight = image.naturalHeight * scale
  context.drawImage(image, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight)
  canvasReady.value = true
}

const requestFrame = (index: number) => {
  targetFrame = Math.min(props.story.frameCount - 1, Math.max(0, index))
  currentFrame.value = targetFrame
  if (frames[targetFrame]) renderFrame()
  else void loadFrame(targetFrame)
  for (let offset = 1; offset <= 3; offset += 1) {
    if (targetFrame + offset < props.story.frameCount) void loadFrame(targetFrame + offset)
    if (targetFrame - offset >= 0) void loadFrame(targetFrame - offset)
  }
}

const preloadSequence = async () => {
  if (preloadPromise) return preloadPromise
  if (preloadCursor >= props.story.frameCount || preloadCancelled) return
  const worker = async () => {
    while (!preloadCancelled && preloadCursor < props.story.frameCount) {
      const index = preloadCursor
      preloadCursor += 1
      await loadFrame(index)
    }
  }
  preloadPromise = Promise.all(Array.from({ length: 6 }, worker)).then(() => undefined)
  await preloadPromise
}

const updateNarrative = (nextProgress: number) => {
  progress.value = nextProgress
  activeStep.value = Math.min(2, Math.floor(Math.min(.9999, nextProgress) * 3))
}

onMounted(() => {
  frameDirectory = window.matchMedia('(max-width: 760px)').matches ? 'mobile' : 'desktop'
  void loadFrame(0)

  observer = new IntersectionObserver((entries) => {
    if (entries.some(entry => entry.isIntersecting)) { void preloadSequence(); observer?.disconnect() }
  }, { rootMargin: '130% 0px' })
  if (root.value) observer.observe(root.value)

  resizeObserver = new ResizeObserver(renderFrame)
  if (visual.value) resizeObserver.observe(visual.value)

  ctx = gsap.context(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const playhead = { frame: 0 }
    scrollTween = gsap.to(playhead, {
      frame: props.story.frameCount - 1,
      ease: 'none',
      onUpdate: () => requestFrame(Math.round(playhead.frame)),
      scrollTrigger: {
        trigger: root.value,
        start: 'top top',
        end: () => `+=${Math.max(window.innerHeight * 2.2, props.story.frameCount * 8)}`,
        scrub: .28,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 20 - props.index,
        onEnter: () => { void preloadSequence() },
        onEnterBack: () => { void preloadSequence() },
        onUpdate: self => updateNarrative(self.progress),
      },
    })
  }, root.value ?? undefined)
})

onBeforeUnmount(() => {
  preloadCancelled = true
  observer?.disconnect()
  resizeObserver?.disconnect()
  scrollTween?.kill()
  ctx?.revert()
})
</script>

<style scoped>
.sequence-chapter { position: relative; height: 100svh; min-height: 680px; overflow: hidden; color: var(--onyx); background: var(--paper); }
.sequence-chapter:nth-child(even) { background: #efefeb; }
.sequence-shell { display: grid; height: 100%; padding-top: 108px; padding-bottom: 34px; grid-template-columns: minmax(0, 1.18fr) minmax(360px, .72fr); gap: clamp(46px, 6vw, 96px); }
.sequence-visual { position: relative; min-width: 0; height: 100%; overflow: hidden; border: 1px solid rgba(17,19,20,.08); border-radius: clamp(26px, 3.2vw, 52px); background: #f4f4f1; box-shadow: 0 28px 80px rgba(12,15,17,.07); isolation: isolate; }
.sequence-visual::after { position: absolute; z-index: 3; inset: 0; border-radius: inherit; box-shadow: inset 0 1px rgba(255,255,255,.85); content: ''; pointer-events: none; }
.sequence-poster,.sequence-visual canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.sequence-poster { z-index: 0; object-fit: contain; transition: opacity .45s ease; }
.sequence-visual canvas { z-index: 1; opacity: 0; transition: opacity .45s ease; }
.sequence-visual.ready canvas { opacity: 1; }
.sequence-visual.ready .sequence-poster { opacity: 0; }
.visual-index { position: absolute; z-index: 4; top: 25px; right: 28px; left: 28px; display: flex; align-items: center; gap: 11px; color: rgba(17,19,20,.38); font-size: .63rem; font-weight: 650; letter-spacing: .08em; }
.visual-index i { height: 1px; background: rgba(17,19,20,.15); flex: 1; }
.sequence-status { position: absolute; z-index: 4; right: 29px; bottom: 28px; left: 29px; display: flex; justify-content: space-between; color: rgba(17,19,20,.45); font-size: .62rem; letter-spacing: .075em; text-transform: uppercase; }
.sequence-status strong { color: rgba(17,19,20,.7); font-weight: 650; font-variant-numeric: tabular-nums; }
.sequence-progress { position: absolute; z-index: 4; right: 29px; bottom: 15px; left: 29px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
.sequence-progress i { height: 2px; overflow: hidden; background: rgba(17,19,20,.12); }
.sequence-progress b { display: block; width: 100%; height: 100%; background: var(--blue); transform: scaleX(0); transform-origin: left center; }
.sequence-copy { display: flex; min-width: 0; padding: 4vh 0 2vh; flex-direction: column; }
.product-overline { margin: 0 0 18px; color: var(--blue); font-size: .67rem; font-weight: 650; letter-spacing: .11em; text-transform: uppercase; }
.product-identity h3 { max-width: 590px; margin: 0; font-size: clamp(2.65rem, 4.55vw, 5rem); font-weight: 300; line-height: .94; letter-spacing: -.057em; }
.product-identity > p:last-child { max-width: 510px; margin: 25px 0 0; color: #666b6f; font-size: clamp(.86rem, 1.05vw, 1rem); line-height: 1.68; }
.detail-window { position: relative; min-height: 230px; margin-top: auto; }
.detail-window article { position: absolute; inset: auto 0 0; visibility: hidden; opacity: 0; transform: translateY(20px); filter: blur(8px); transition: opacity .42s ease, transform .6s var(--ease), filter .48s ease, visibility 0s linear .55s; }
.detail-window article.active { visibility: visible; opacity: 1; transform: none; filter: blur(0); transition-delay: .08s; }
.detail-window span { color: var(--blue); font-size: .63rem; font-weight: 650; letter-spacing: .08em; text-transform: uppercase; }
.detail-window h4 { max-width: 500px; margin: 13px 0 12px; font-size: clamp(1.55rem, 2.25vw, 2.55rem); font-weight: 400; line-height: 1.05; letter-spacing: -.04em; }
.detail-window p { max-width: 500px; margin: 0; color: #656a6d; font-size: .84rem; line-height: 1.62; }
.detail-window small { display: block; margin-top: 17px; color: #25292c; font-size: .63rem; letter-spacing: .055em; text-transform: uppercase; }
.sequence-copy :deep(.arrow-link) { margin-top: 27px; align-self: flex-start; }
@media (max-width: 900px) {
  .sequence-chapter { min-height: 720px; }
  .sequence-shell { padding-top: 88px; padding-bottom: 22px; grid-template-columns: 1fr; grid-template-rows: minmax(280px, 46vh) 1fr; gap: 24px; }
  .sequence-visual { border-radius: 28px; }
  .sequence-copy { display: grid; padding: 0; grid-template-columns: 1fr 1fr; gap: 18px 30px; align-items: end; }
  .product-identity h3 { max-width: 460px; font-size: clamp(2.25rem, 7vw, 3.8rem); }
  .product-identity > p:last-child { margin-top: 14px; font-size: .78rem; line-height: 1.5; }
  .detail-window { min-height: 205px; margin: 0; }
  .detail-window h4 { font-size: clamp(1.45rem, 3.4vw, 2rem); }
  .detail-window p { font-size: .76rem; line-height: 1.5; }
  .sequence-copy :deep(.arrow-link) { margin-top: 0; }
}
@media (max-width: 620px) {
  .sequence-chapter { min-height: 700px; }
  .sequence-shell { padding-top: 76px; padding-bottom: 18px; grid-template-rows: minmax(250px, 42vh) 1fr; gap: 20px; }
  .sequence-copy { display: flex; gap: 0; }
  .product-overline { margin-bottom: 10px; }
  .product-identity h3 { max-width: 360px; font-size: clamp(2rem, 10.6vw, 3rem); }
  .product-identity > p:last-child { display: none; }
  .detail-window { width: 100%; min-height: 194px; margin-top: auto; }
  .detail-window h4 { max-width: 340px; margin-top: 9px; font-size: 1.55rem; }
  .detail-window p { max-width: 370px; }
  .detail-window small { margin-top: 11px; font-size: .56rem; }
  .sequence-copy :deep(.arrow-link) { display: none; }
  .visual-index { top: 18px; right: 19px; left: 19px; }
  .sequence-status { right: 19px; bottom: 21px; left: 19px; }
  .sequence-status span { display: none; }
  .sequence-progress { right: 19px; bottom: 11px; left: 19px; }
}
@media (prefers-reduced-motion: reduce) {
  .sequence-visual canvas { display: none; }
  .sequence-poster { opacity: 1 !important; }
}
</style>
