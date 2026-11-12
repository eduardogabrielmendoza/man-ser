<template>
  <section ref="root" class="service-sequence dark-section" :aria-labelledby="`${story.id}-service-title`">
    <div ref="visual" class="service-frame" :class="{ ready: canvasReady }">
      <img class="service-poster" :src="story.poster" :alt="story.name" decoding="async">
      <canvas ref="canvas" role="img" :aria-label="`${story.name}, secuencia controlada por desplazamiento`" />
    </div>
    <div class="service-scrim" />

    <div class="sequence-overlay shell">
      <div class="sequence-meta" aria-hidden="true">
        <span>Servicio {{ String(index + 1).padStart(2, '0') }}</span><i /><span>{{ String(currentFrame + 1).padStart(3, '0') }} / {{ String(story.frameCount).padStart(3, '0') }}</span>
      </div>
      <div class="service-copy">
        <div class="service-identity">
          <p>{{ story.shortName }}</p>
          <h2 :id="`${story.id}-service-title`">{{ story.name }}</h2>
          <span>{{ story.summary }}</span>
        </div>
        <div class="detail-window" aria-live="polite">
          <article v-for="(step, stepIndex) in story.steps" :key="step.title" :class="{ active: activeStep === stepIndex }" :aria-hidden="activeStep !== stepIndex">
            <small>0{{ stepIndex + 1 }} — {{ step.label }}</small>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
            <strong>{{ step.specification }}</strong>
          </article>
        </div>
      </div>
      <div class="sequence-progress" aria-hidden="true"><i v-for="stepIndex in 3" :key="stepIndex"><b :style="progressStyle(stepIndex - 1)" /></i></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ServiceStory } from '~/data/serviceStories'
gsap.registerPlugin(ScrollTrigger)
const props = defineProps<{ story: ServiceStory; index: number }>()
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
let mobileLayout = false
const frames: Array<HTMLImageElement | undefined> = []
const pending = new Map<number, Promise<HTMLImageElement | undefined>>()
const progressStyle = (stepIndex: number) => ({ transform: `scaleX(${Math.min(1, Math.max(0, progress.value * 3 - stepIndex))})` })
const frameUrl = (index: number) => `${props.story.sequence}/${frameDirectory}/frame-${String(index).padStart(3, '0')}.webp`
const loadFrame = (index: number) => {
  if (frames[index]) return Promise.resolve(frames[index])
  const queued = pending.get(index)
  if (queued) return queued
  const request = new Promise<HTMLImageElement | undefined>((resolve) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => { frames[index] = image; pending.delete(index); if (index === targetFrame || !canvasReady.value) renderFrame(); resolve(image) }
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
  context.fillStyle = '#101214'
  context.fillRect(0, 0, width, height)
  const scale = mobileLayout ? Math.min(width / image.naturalWidth, height / image.naturalHeight) : Math.max(width / image.naturalWidth, height / image.naturalHeight)
  const imageWidth = image.naturalWidth * scale
  const imageHeight = image.naturalHeight * scale
  context.drawImage(image, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight)
  canvasReady.value = true
}
const requestFrame = (index: number) => {
  targetFrame = Math.min(props.story.frameCount - 1, Math.max(0, index))
  currentFrame.value = targetFrame
  if (frames[targetFrame]) renderFrame(); else void loadFrame(targetFrame)
  for (let offset = 1; offset <= 3; offset += 1) {
    if (targetFrame + offset < props.story.frameCount) void loadFrame(targetFrame + offset)
    if (targetFrame - offset >= 0) void loadFrame(targetFrame - offset)
  }
}
const preloadSequence = async () => {
  if (preloadPromise || preloadCursor >= props.story.frameCount || preloadCancelled) return preloadPromise
  const worker = async () => { while (!preloadCancelled && preloadCursor < props.story.frameCount) { const index = preloadCursor; preloadCursor += 1; await loadFrame(index) } }
  preloadPromise = Promise.all(Array.from({ length: 6 }, worker)).then(() => undefined)
  await preloadPromise
}
const updateNarrative = (nextProgress: number) => { progress.value = nextProgress; activeStep.value = Math.min(2, Math.floor(Math.min(.9999, nextProgress) * 3)) }
onMounted(() => {
  mobileLayout = window.matchMedia('(max-width: 760px)').matches
  frameDirectory = mobileLayout ? 'mobile' : 'desktop'
  void loadFrame(0)
  observer = new IntersectionObserver((entries) => { if (entries.some(entry => entry.isIntersecting)) { void preloadSequence(); observer?.disconnect() } }, { rootMargin: '120% 0px' })
  if (root.value) observer.observe(root.value)
  resizeObserver = new ResizeObserver(renderFrame)
  if (visual.value) resizeObserver.observe(visual.value)
  ctx = gsap.context(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const playhead = { frame: 0 }
    scrollTween = gsap.to(playhead, { frame: props.story.frameCount - 1, ease: 'none', onUpdate: () => requestFrame(Math.round(playhead.frame)), scrollTrigger: { trigger: root.value, start: 'top top', end: () => `+=${Math.max(window.innerHeight * 2.1, props.story.frameCount * 7)}`, scrub: .28, pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 30 - props.index, onEnter: () => { void preloadSequence() }, onEnterBack: () => { void preloadSequence() }, onUpdate: self => updateNarrative(self.progress) } })
  }, root.value ?? undefined)
})
onBeforeUnmount(() => { preloadCancelled = true; observer?.disconnect(); resizeObserver?.disconnect(); scrollTween?.kill(); ctx?.revert() })
</script>

<style scoped>
.service-sequence{position:relative;height:100svh;min-height:690px;overflow:hidden;isolation:isolate}.service-frame,.service-poster,.service-frame canvas,.service-scrim{position:absolute;inset:0;width:100%;height:100%}.service-frame{z-index:-3;background:var(--onyx)}.service-poster{object-fit:cover;transition:opacity .45s ease}.service-frame canvas{opacity:0;transition:opacity .45s ease}.service-frame.ready canvas{opacity:1}.service-frame.ready .service-poster{opacity:0}.service-scrim{z-index:-2;background:linear-gradient(90deg,rgba(8,10,12,.84) 0%,rgba(8,10,12,.2) 53%,rgba(8,10,12,.62) 100%),linear-gradient(0deg,rgba(8,10,12,.93) 0%,transparent 62%)}.sequence-overlay{position:relative;display:flex;height:100%;padding-top:112px;padding-bottom:34px;flex-direction:column}.sequence-meta{display:flex;align-items:center;gap:12px;color:rgba(255,255,255,.55);font-size:.62rem;font-weight:600;letter-spacing:.095em;text-transform:uppercase}.sequence-meta i{height:1px;background:rgba(255,255,255,.25);flex:1}.sequence-meta span:last-child{font-variant-numeric:tabular-nums}.service-copy{display:grid;margin-top:auto;grid-template-columns:minmax(0,1.05fr) minmax(360px,.65fr);gap:clamp(60px,10vw,160px);align-items:end}.service-identity>p{margin:0 0 17px;color:rgba(255,255,255,.63);font-size:.67rem;font-weight:650;letter-spacing:.12em;text-transform:uppercase}.service-identity h2{max-width:760px;margin:0;font-size:clamp(3.4rem,6.6vw,7rem);font-weight:300;line-height:.9;letter-spacing:-.064em}.service-identity>span{display:block;max-width:570px;margin-top:24px;color:rgba(255,255,255,.64);font-size:.9rem;line-height:1.62}.detail-window{position:relative;min-height:270px}.detail-window article{position:absolute;inset:auto 0 0;visibility:hidden;opacity:0;transform:translateY(24px);filter:blur(9px);transition:opacity .42s ease,transform .62s var(--ease),filter .48s ease,visibility 0s linear .55s}.detail-window article.active{visibility:visible;opacity:1;transform:none;filter:blur(0);transition-delay:.07s}.detail-window small{color:#8fb7e5;font-size:.63rem;font-weight:650;letter-spacing:.09em;text-transform:uppercase}.detail-window h3{max-width:500px;margin:14px 0 13px;font-size:clamp(1.7rem,2.5vw,2.8rem);font-weight:400;line-height:1.04;letter-spacing:-.045em}.detail-window p{max-width:490px;margin:0;color:rgba(255,255,255,.63);font-size:.82rem;line-height:1.62}.detail-window strong{display:block;margin-top:18px;color:rgba(255,255,255,.82);font-size:.61rem;font-weight:500;letter-spacing:.07em;text-transform:uppercase}.sequence-progress{display:grid;margin-top:28px;grid-template-columns:repeat(3,1fr);gap:6px}.sequence-progress i{height:2px;overflow:hidden;background:rgba(255,255,255,.16)}.sequence-progress b{display:block;width:100%;height:100%;background:#86b5ea;transform-origin:left center}@media(max-width:900px){.service-copy{grid-template-columns:1fr 1fr;gap:34px}.service-identity h2{font-size:clamp(3rem,8vw,5rem)}.service-identity>span{font-size:.8rem}.detail-window{min-height:245px}}@media(max-width:760px){.service-sequence{min-height:720px;background:var(--onyx)}.service-frame{z-index:0;top:78px;right:14px;bottom:auto;left:14px;width:auto;height:auto;aspect-ratio:16/9;overflow:hidden;border:1px solid rgba(255,255,255,.14);border-radius:28px}.service-poster{object-fit:contain}.service-scrim{z-index:1;top:78px;right:14px;bottom:auto;left:14px;width:auto;height:auto;aspect-ratio:16/9;border-radius:28px;background:linear-gradient(0deg,rgba(8,10,12,.45),transparent 58%);pointer-events:none}.sequence-overlay{z-index:2;padding-top:96px;padding-bottom:18px}.sequence-meta{padding:0 15px}.service-copy{display:flex;margin-top:clamp(225px,56vw,425px);flex-direction:column;gap:0}.service-identity>p{margin-bottom:9px}.service-identity h2{font-size:clamp(2.4rem,11.7vw,3.8rem);line-height:.92}.service-identity>span{display:none}.detail-window{width:100%;min-height:202px;margin-top:auto}.detail-window h3{max-width:360px;margin:9px 0 9px;font-size:1.55rem}.detail-window p{max-width:390px;font-size:.75rem;line-height:1.5}.detail-window strong{margin-top:11px;font-size:.55rem}.sequence-progress{margin-top:10px}}@media(prefers-reduced-motion:reduce){.service-frame canvas{display:none}.service-poster{opacity:1!important}}
</style>
