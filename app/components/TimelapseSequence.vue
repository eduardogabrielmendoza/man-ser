<template>
  <section ref="root" class="sequence" aria-label="Evolución de la planta MAN-SER">
    <div ref="stage" class="sequence-stage">
      <div ref="media" class="sequence-media">
        <canvas ref="canvas" role="img" aria-label="Construcción progresiva de la planta industrial MAN-SER" />
        <img class="sequence-poster" src="/timelapse/desktop/frame-000.webp" alt="Terreno donde se construyó la planta MAN-SER">
        <img class="sequence-fallback" src="/timelapse/desktop/frame-122.webp" alt="Planta industrial MAN-SER finalizada">
        <div class="sequence-shade" />

        <div class="sequence-head shell">
          <p class="section-kicker light">Una planta construida para producir</p>
          <p class="sequence-counter"><span ref="counter">000</span> / 122</p>
        </div>

        <div class="sequence-copy shell">
          <div class="sequence-caption caption-a">
            <span>01</span>
            <h2>Primero, el lugar donde una idea podía crecer.</h2>
          </div>
          <div class="sequence-caption caption-b">
            <span>02</span>
            <h2>Estructura, oficio y decisiones que toman forma.</h2>
          </div>
          <div class="sequence-caption caption-c">
            <span>03</span>
            <h2>MAN-SER. Una planta pensada para hacer industria.</h2>
          </div>
        </div>

        <div class="sequence-progress" aria-hidden="true"><i ref="progress" /></div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FRAME_COUNT = 123
const M_CLIP = 'polygon(38% 72%,38% 28%,44% 28%,50% 47%,56% 28%,62% 28%,62% 72%,56% 72%,56% 46%,52.5% 59%,47.5% 59%,44% 46%,44% 72%)'
const PILLAR_CLIP = 'polygon(46% 72%,46% 28%,48% 28%,50% 28%,52% 28%,54% 28%,54% 72%,53% 72%,52% 72%,51% 72%,49% 72%,48% 72%,47% 72%)'
const FULL_CLIP = 'polygon(0% 100%,0% 0%,20% 0%,40% 0%,60% 0%,100% 0%,100% 100%,80% 100%,70% 100%,60% 100%,40% 100%,30% 100%,20% 100%)'

const root = ref<HTMLElement | null>(null)
const stage = ref<HTMLElement | null>(null)
const media = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const counter = ref<HTMLElement | null>(null)
const progress = ref<HTMLElement | null>(null)
const images: Array<HTMLImageElement | undefined> = new Array(FRAME_COUNT)
let ctx: gsap.Context | undefined
let resizeObserver: ResizeObserver | undefined
let intersectionObserver: IntersectionObserver | undefined
let preloadTimer: number | undefined
let currentFrame = 0

const sourceFor = (frame: number) => {
  const size = window.innerWidth <= 720 ? 'mobile' : 'desktop'
  return `/timelapse/${size}/frame-${String(frame).padStart(3, '0')}.webp`
}

const render = (frame = currentFrame) => {
  const target = canvas.value
  const image = images[frame]
  if (!target || !image?.complete || !image.naturalWidth) return
  const context = target.getContext('2d')
  if (!context) return
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const rect = target.getBoundingClientRect()
  const width = Math.max(1, Math.round(rect.width * dpr))
  const height = Math.max(1, Math.round(rect.height * dpr))
  if (target.width !== width || target.height !== height) {
    target.width = width
    target.height = height
  }
  const fitEntireFrame = window.innerWidth <= 860
  const scale = fitEntireFrame
    ? Math.min(width / image.naturalWidth, height / image.naturalHeight)
    : Math.max(width / image.naturalWidth, height / image.naturalHeight)
  const drawWidth = image.naturalWidth * scale
  const drawHeight = image.naturalHeight * scale
  context.clearRect(0, 0, width, height)
  context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight)
}

const loadFrame = (index: number) => {
  if (images[index]) return
  const image = new Image()
  image.decoding = 'async'
  image.onload = () => {
    if (index === currentFrame) render(index)
  }
  image.src = sourceFor(index)
  images[index] = image
}

const loadImages = () => {
  let cursor = 0
  const loadBatch = () => {
    const end = Math.min(cursor + 10, FRAME_COUNT)
    for (; cursor < end; cursor += 1) loadFrame(cursor)
    if (cursor < FRAME_COUNT) preloadTimer = window.setTimeout(loadBatch, 90)
  }
  loadBatch()
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)
  if (reduced || saveData || !root.value || !stage.value) {
    root.value?.classList.add('sequence-static')
    return
  }

  loadFrame(0)
  intersectionObserver = new IntersectionObserver((entries) => {
    if (!entries.some(entry => entry.isIntersecting)) return
    loadImages()
    intersectionObserver?.disconnect()
  }, { rootMargin: '1200px 0px' })
  intersectionObserver.observe(root.value)

  resizeObserver = new ResizeObserver(() => render())
  if (canvas.value) resizeObserver.observe(canvas.value)

  ctx = gsap.context(() => {
    const captions = gsap.utils.toArray<HTMLElement>('.sequence-caption')
    const [captionOne, captionTwo, captionThree] = captions
    if (!captionOne || !captionTwo || !captionThree || !media.value) return

    const playhead = { frame: 0 }
    const hold = { progress: 0 }
    const mobileScene = window.matchMedia('(max-width: 860px)').matches
    const stableViewport = stage.value?.clientHeight || window.innerHeight
    const mediaStyle = getComputedStyle(media.value)
    const initialClip = mediaStyle.getPropertyValue('--sequence-m-clip').trim() || M_CLIP
    const pillarClip = mediaStyle.getPropertyValue('--sequence-pillar-clip').trim() || PILLAR_CLIP

    gsap.set(media.value, { autoAlpha: 1, clipPath: initialClip, backgroundColor: '#050607' })
    gsap.set([canvas.value, '.sequence-poster', '.sequence-shade'], { autoAlpha: 0 })
    gsap.set('.sequence-head', { autoAlpha: 0, y: 14 })
    gsap.set(captions, { autoAlpha: 0, y: 24 })
    gsap.set(progress.value, { scaleX: 0 })

    const master = gsap.timeline({
      scrollTrigger: {
        trigger: root.value,
        start: 'top top',
        end: () => mobileScene
          ? `+=${Math.max(stableViewport * 1.8, (root.value?.offsetHeight ?? stableViewport * 3.3) - stableViewport)}`
          : `+=${Math.max(window.innerHeight * 1.8, (root.value?.offsetHeight ?? window.innerHeight * 3.6) - window.innerHeight * 2)}`,
        scrub: mobileScene ? true : 1,
        invalidateOnRefresh: true,
        refreshPriority: 2,
      },
    })

    master
      .addLabel('mark', 0)
      .to(hold, { progress: .06, duration: .06, ease: 'none' }, 'mark')
      .to([canvas.value, '.sequence-poster'], { autoAlpha: 1, duration: .14, ease: 'power2.inOut' }, .06)
      .to('.sequence-shade', { autoAlpha: 1, duration: .12, ease: 'power1.inOut' }, .08)
      .to(media.value, { clipPath: pillarClip, duration: .18, ease: 'power3.inOut' }, .08)
      .to(hold, { progress: .29, duration: .03, ease: 'none' }, .26)
      .addLabel('open', .29)
      .to(media.value, { clipPath: FULL_CLIP, duration: .17, ease: 'power3.inOut' }, 'open')
      .fromTo([canvas.value, '.sequence-poster'], { scale: 1.045 }, { scale: 1, duration: .17, ease: 'power2.out' }, 'open')
      .to('.sequence-head', { autoAlpha: 1, y: 0, duration: .04, ease: 'power2.out' }, .44)
      .fromTo(captionOne, { autoAlpha: 0, y: 24, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .04, ease: 'power2.out' }, .45)
      .to(captionOne, { autoAlpha: 0, y: -18, filter: 'blur(7px)', duration: .03, ease: 'power2.in' }, .59)
      .fromTo(captionTwo, { autoAlpha: 0, y: 24, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .04, ease: 'power2.out' }, .61)
      .to(captionTwo, { autoAlpha: 0, y: -18, filter: 'blur(7px)', duration: .03, ease: 'power2.in' }, .75)
      .fromTo(captionThree, { autoAlpha: 0, y: 24, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .04, ease: 'power2.out' }, .77)
      .to(playhead, {
        frame: FRAME_COUNT - 1,
        snap: 'frame',
        duration: .49,
        ease: 'none',
        onUpdate: () => {
          currentFrame = gsap.utils.clamp(0, FRAME_COUNT - 1, Math.round(playhead.frame))
          loadFrame(currentFrame)
          render(currentFrame)
          if (counter.value) counter.value.textContent = String(currentFrame).padStart(3, '0')
        },
      }, .45)
      .to(progress.value, { scaleX: 1, duration: .49, ease: 'none' }, .45)
      .to(hold, { progress: 1, duration: .06, ease: 'none' }, .94)
  }, root.value)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
  if (preloadTimer) window.clearTimeout(preloadTimer)
  ctx?.revert()
  images.splice(0)
})
</script>

<style scoped>
.sequence { position: relative; z-index: 1; width: 100%; height: 460vh; margin: 0; color: white; background: var(--paper); }
.sequence-stage { position: sticky; top: 0; height: 100svh; overflow: hidden; background: var(--paper); }
.sequence-media { --sequence-m-clip: polygon(38% 72%,38% 28%,44% 28%,50% 47%,56% 28%,62% 28%,62% 72%,56% 72%,56% 46%,52.5% 59%,47.5% 59%,44% 46%,44% 72%); --sequence-pillar-clip: polygon(46% 72%,46% 28%,48% 28%,50% 28%,52% 28%,54% 28%,54% 72%,53% 72%,52% 72%,51% 72%,49% 72%,48% 72%,47% 72%); position: absolute; z-index: 1; inset: 12px; overflow: hidden; border-radius: 52px; background: #050607; clip-path: var(--sequence-m-clip); will-change: clip-path; }
canvas, .sequence-poster, .sequence-fallback { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
canvas { z-index: 1; opacity: 0; }
.sequence-poster, .sequence-shade { opacity: 0; }
.sequence-fallback { display: none; }
.sequence-shade { position: absolute; z-index: 2; inset: 0; background: linear-gradient(90deg, rgba(7,9,11,.72), transparent 65%), linear-gradient(0deg, rgba(7,9,11,.55), transparent 50%); }
.sequence-head { position: absolute; z-index: 2; top: 120px; left: 50%; display: flex; justify-content: space-between; transform: translateX(-50%); }
.sequence-counter { margin: 0; color: rgba(255,255,255,.62); font-size: .7rem; letter-spacing: .08em; }
.sequence-copy { position: absolute; z-index: 2; bottom: 10vh; left: 50%; transform: translateX(-50%); }
.sequence-caption { position: absolute; bottom: 0; left: 0; max-width: 820px; opacity: 0; visibility: hidden; }
.sequence-caption span { color: rgba(255,255,255,.46); font-size: .7rem; }
.sequence-caption h2 { max-width: 920px; margin: 18px 0 0; font-size: clamp(2.6rem, 5.7vw, 6rem); font-weight: 300; line-height: .94; letter-spacing: -.06em; }
.sequence-progress { position: absolute; z-index: 3; right: 0; bottom: 0; left: 0; height: 3px; background: rgba(255,255,255,.18); }
.sequence-progress i { display: block; width: 100%; height: 100%; background: var(--blue); transform: scaleX(0); transform-origin: left; }
.sequence-static { width: var(--shell); height: 100svh; margin-inline: auto; }
.sequence-static .sequence-media { opacity: 1 !important; visibility: visible !important; clip-path: inset(0 round var(--radius-lg)) !important; }
.sequence-static canvas, .sequence-static .sequence-poster, .sequence-static .sequence-counter, .sequence-static .sequence-progress { display: none; }
.sequence-static .sequence-fallback { display: block; }
.sequence-static .caption-a, .sequence-static .caption-b { display: none; }
.sequence-static .caption-c { opacity: 1; visibility: visible; }

@media (max-width: 640px) {
  .sequence { height: 330svh; }
  .sequence-media { --sequence-m-clip: polygon(5% 65%,5% 35%,24% 35%,50% 51%,76% 35%,95% 35%,95% 65%,76% 65%,76% 49%,61% 61%,39% 61%,24% 49%,24% 65%); --sequence-pillar-clip: polygon(38% 65%,38% 35%,42% 35%,47% 35%,53% 35%,62% 35%,62% 65%,58% 65%,56% 65%,53% 65%,47% 65%,44% 65%,42% 65%); inset: 6px; border-radius: 28px; }
  canvas, .sequence-poster, .sequence-fallback { object-fit: contain; background: #050607; }
  .sequence-head { top: 98px; right: 20px; left: 20px; width: auto; max-width: none; transform: none; }
  .sequence-head .section-kicker { max-width: calc(100% - 86px); }
  .sequence-counter { flex: 0 0 auto; padding-left: 10px; white-space: nowrap; }
  .sequence-shade { background: linear-gradient(0deg, rgba(7,9,11,.82), transparent 72%); }
  .sequence-copy { right: 20px; bottom: 10svh; left: 20px; width: auto; max-width: none; transform: none; }
  .sequence-caption { right: 0; width: 100%; max-width: none; }
  .sequence-caption h2 { max-width: 100%; font-size: clamp(2.35rem, 10.8vw, 3.75rem); overflow-wrap: anywhere; }
  .sequence-media { contain: paint; backface-visibility: hidden; transform: translateZ(0); }
}

@media (min-width: 641px) and (max-width: 860px) {
  .sequence { height: 430vh; }
  .sequence-media { --sequence-m-clip: polygon(8% 66%,8% 34%,25% 34%,50% 50%,75% 34%,92% 34%,92% 66%,75% 66%,75% 49%,60% 61%,40% 61%,25% 49%,25% 66%); --sequence-pillar-clip: polygon(39% 66%,39% 34%,43% 34%,47% 34%,53% 34%,61% 34%,61% 66%,57% 66%,55% 66%,53% 66%,47% 66%,45% 66%,43% 66%); }
}
</style>
