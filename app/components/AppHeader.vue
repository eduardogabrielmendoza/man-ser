<template>
  <header ref="header" class="site-header" :class="{ 'menu-is-open': menuOpen }">
    <NuxtLink ref="brandLink" to="/" class="brand" aria-label="MAN-SER, ir al inicio" @click="closeMenu">
      <img src="/images/inicio/logo.png" alt="MAN-SER" width="2064" height="318">
    </NuxtLink>

    <div ref="dock" class="header-dock" @mouseenter="cancelMegaClose" @mouseleave="scheduleMegaClose">
      <NuxtLink ref="dockBrand" to="/" class="dock-logo-space" aria-label="MAN-SER, ir al inicio">
        <img src="/images/inicio/logo.png" alt="" width="2064" height="318">
      </NuxtLink>
      <nav class="desktop-nav" aria-label="Navegación principal">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          :class="{ active: isActive(item.to) }"
          @mouseenter="handleNavEnter(item.to)"
          @focus="handleNavEnter(item.to)"
        >
          {{ item.label }}
          <PhCaretDown v-if="hasMegaMenu(item.to)" :size="10" weight="bold" />
          <PhArrowUpRight v-else-if="item.to === '/contacto'" :size="10" weight="bold" />
        </NuxtLink>
      </nav>

      <div class="mega-panel" :class="{ open: megaOpen }">
        <div class="mega-columns">
          <div>
            <NuxtLink v-for="product in products" :key="product.id" :to="`/productos#${product.id}`">
              {{ product.shortName }}
            </NuxtLink>
          </div>
          <div>
            <NuxtLink to="/productos">Visión general</NuxtLink>
            <NuxtLink to="/productos#maquinas-lavadoras">Aplicaciones</NuxtLink>
            <NuxtLink to="/contacto">Proyectos especiales</NuxtLink>
          </div>
          <div>
            <NuxtLink to="/nosotros">Nuestra empresa</NuxtLink>
            <NuxtLink to="/nosotros">Planta industrial</NuxtLink>
            <NuxtLink to="/nosotros">Calidad</NuxtLink>
            <NuxtLink to="/contacto">Contacto</NuxtLink>
          </div>
          <div>
            <NuxtLink v-for="service in services.slice(0, 3)" :key="service.id" :to="`/servicios#${service.id}`">
              {{ service.name }} <PhArrowUpRight :size="11" />
            </NuxtLink>
            <NuxtLink to="/servicios">Más servicios <PhArrowUpRight :size="11" /></NuxtLink>
          </div>
        </div>
        <div class="mega-actions">
          <NuxtLink to="/contacto">INICIAR CONSULTA <PhArrowRight :size="14" /></NuxtLink>
          <NuxtLink to="/nosotros">CONOCER MAN-SER <PhArrowRight :size="14" /></NuxtLink>
        </div>
      </div>
    </div>

    <button class="menu-button" type="button" :aria-expanded="menuOpen" aria-controls="mobile-menu" @click="toggleMenu">
      <span>{{ menuOpen ? 'Cerrar' : 'Menú' }}</span><span class="menu-glyph" aria-hidden="true"><i /><i /></span>
    </button>

    <div id="mobile-menu" ref="menu" class="mobile-menu" :aria-hidden="!menuOpen">
      <div class="mobile-menu-main">
        <nav aria-label="Navegación móvil">
          <NuxtLink to="/" :tabindex="menuOpen ? 0 : -1" @click="closeMenu"><span>01</span>Inicio</NuxtLink>
          <NuxtLink to="/nosotros" :tabindex="menuOpen ? 0 : -1" @click="closeMenu"><span>02</span>Nosotros</NuxtLink>
          <button type="button" :aria-expanded="mobileSection === 'productos'" @click="toggleSection('productos')"><span>03</span>Productos<PhPlus :size="20" /></button>
          <div class="mobile-subnav" :class="{ open: mobileSection === 'productos' }"><NuxtLink v-for="product in products" :key="product.id" :to="`/productos#${product.id}`" @click="closeMenu">{{ product.shortName }}</NuxtLink></div>
          <button type="button" :aria-expanded="mobileSection === 'servicios'" @click="toggleSection('servicios')"><span>04</span>Servicios<PhPlus :size="20" /></button>
          <div class="mobile-subnav" :class="{ open: mobileSection === 'servicios' }"><NuxtLink v-for="service in services" :key="service.id" :to="`/servicios#${service.id}`" @click="closeMenu">{{ service.name }}</NuxtLink></div>
          <NuxtLink to="/contacto" :tabindex="menuOpen ? 0 : -1" @click="closeMenu"><span>05</span>Contacto</NuxtLink>
        </nav>
      </div>
      <div class="mobile-menu-meta"><p>{{ contact.address }}, {{ contact.city }}</p><a :href="contact.instagram" target="_blank" rel="noreferrer">Instagram</a></div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { PhArrowRight, PhArrowUpRight, PhCaretDown, PhPlus } from '@phosphor-icons/vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { navigation, contact } from '~/data/site'
import { products } from '~/data/products'
import { services } from '~/data/services'

gsap.registerPlugin(ScrollTrigger)

const route = useRoute()
const menuOpen = ref(false)
const mobileSection = ref('')
const megaOpen = ref(false)
const header = ref<HTMLElement | null>(null)
const dock = ref<HTMLElement | null>(null)
const brandLink = ref<{ $el: HTMLElement } | null>(null)
const dockBrand = ref<{ $el: HTMLElement } | null>(null)
const menu = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined
let dockTrigger: ScrollTrigger | undefined
let dockTimeline: gsap.core.Timeline | undefined
let megaCloseTimer: number | undefined

const isActive = (path: string) => path === '/' ? route.path === '/' : route.path.startsWith(path)
const closeMega = () => { megaOpen.value = false }
const cancelMegaClose = () => {
  if (megaCloseTimer) window.clearTimeout(megaCloseTimer)
  megaCloseTimer = undefined
}
const scheduleMegaClose = () => {
  cancelMegaClose()
  megaCloseTimer = window.setTimeout(closeMega, 110)
}
const hasMegaMenu = (path: string) => path === '/productos' || path === '/servicios'
const handleNavEnter = (path: string) => {
  cancelMegaClose()
  megaOpen.value = hasMegaMenu(path)
}
const closeMenu = () => { menuOpen.value = false; mobileSection.value = ''; closeMega() }
const toggleMenu = () => { menuOpen.value = !menuOpen.value }
const toggleSection = (section: string) => { mobileSection.value = mobileSection.value === section ? '' : section }
const onKeydown = (event: KeyboardEvent) => { if (event.key === 'Escape') closeMenu() }

const createDockTransition = () => {
  dockTrigger?.kill()
  dockTimeline?.kill()
  const brand = brandLink.value?.$el
  const dockedBrand = dockBrand.value?.$el
  if (!brand || !dockedBrand || !dock.value || window.innerWidth <= 960) return

  const compactDockWidth = 634
  const logoSlotWidth = 136
  const expandedDockWidth = compactDockWidth + logoSlotWidth

  gsap.set(brand, { x: 0, y: 0, scale: 1, autoAlpha: 1 })
  gsap.set(dockedBrand, { width: 0, x: 28, autoAlpha: 0 })
  gsap.set(dock.value, { width: compactDockWidth, clipPath: 'none' })
  const hero = document.querySelector<HTMLElement>('.home-hero')

  if (!hero) {
    gsap.set(brand, { autoAlpha: 0 })
    gsap.set(dockedBrand, { width: logoSlotWidth, x: 0, autoAlpha: 1 })
    gsap.set(dock.value, { width: expandedDockWidth })
    return
  }

  dockTimeline = gsap.timeline({ paused: true })
  dockTimeline
    .to(dock.value, {
      width: expandedDockWidth,
      duration: .72,
      ease: 'power3.inOut',
    }, 0)
    .to(dockedBrand, {
      width: logoSlotWidth,
      duration: .72,
      ease: 'power3.inOut',
    }, 0)
    .to(brand, {
      autoAlpha: 0,
      y: -5,
      duration: .18,
      ease: 'power2.out',
    }, .42)
    .to(dockedBrand, {
      x: 0,
      autoAlpha: 1,
      duration: .24,
      ease: 'power2.out',
    }, .52)

  dockTrigger = ScrollTrigger.create({
    trigger: hero,
    start: 'bottom top',
    end: 'max',
    invalidateOnRefresh: true,
    onEnter: () => dockTimeline?.play(),
    onLeaveBack: () => dockTimeline?.reverse(),
  })

  requestAnimationFrame(() => {
    if (dockTrigger && window.scrollY >= dockTrigger.start) dockTimeline?.progress(1)
  })
}

watch(() => route.fullPath, async () => { closeMenu(); await nextTick(); createDockTransition() })
watch(menuOpen, (open) => {
  document.documentElement.classList.toggle('nav-open', open)
  if (!menu.value) return
  const targets = menu.value.querySelectorAll('nav > a, nav > button')
  gsap.killTweensOf([menu.value, targets])
  if (open) {
    gsap.set(menu.value, { display: 'flex' })
    gsap.timeline()
      .fromTo(menu.value, { clipPath: 'inset(0 0 100% 0 round 0 0 26px 26px)' }, { clipPath: 'inset(0 0 0% 0 round 0 0 26px 26px)', duration: .58, ease: 'power3.inOut' })
      .fromTo(targets, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .035, duration: .42, ease: 'power3.out' }, '-=.22')
  } else {
    gsap.to(menu.value, { clipPath: 'inset(0 0 100% 0 round 0 0 26px 26px)', duration: .4, ease: 'power3.inOut', onComplete: () => gsap.set(menu.value, { display: 'none' }) })
  }
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  ctx = gsap.context(() => {
    gsap.from(header.value, { y: -18, autoAlpha: 0, duration: .75, ease: 'power3.out', delay: .08 })
    createDockTransition()
  }, header.value ?? undefined)
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('nav-open')
  window.removeEventListener('keydown', onKeydown)
  dockTrigger?.kill()
  dockTimeline?.kill()
  cancelMegaClose()
  ctx?.revert()
})
</script>

<style scoped>
.site-header { position: fixed; z-index: 100; top: 0; left: 50%; display: block; width: calc(100% - 48px); height: 92px; transform: translateX(-50%); pointer-events: none; }
.site-header > * { pointer-events: auto; }
.brand { position: absolute; z-index: 103; top: 28px; left: 0; display: grid; width: 150px; height: 46px; padding: 0; border: 0; border-radius: 0; place-items: center; background: transparent; backdrop-filter: none; transform-origin: center; will-change: transform, opacity; }
.brand img { width: 142px; height: auto; filter: grayscale(1) brightness(0) invert(1); }
.header-dock { position: absolute; z-index: 102; top: 30px; right: 0; display: flex; width: 634px; height: 45px; padding: 0; border: 1px solid rgba(255,255,255,.16); border-radius: 15px; align-items: center; background: linear-gradient(180deg, rgba(91,93,92,.92), rgba(61,63,62,.94)); box-shadow: inset 0 1px rgba(255,255,255,.16), 0 12px 28px rgba(8,10,12,.11); backdrop-filter: blur(18px) saturate(112%); will-change: width; }
.dock-logo-space { display: grid; width: 0; height: 100%; overflow: hidden; flex: 0 0 auto; place-items: center; will-change: width, transform, opacity; }
.dock-logo-space img { width: 96px; height: auto; filter: grayscale(1) brightness(0) invert(1); }
.desktop-nav { display: flex; height: 43px; min-width: 0; flex: 1 1 auto; padding: 0 9px; border: 0; align-items: center; justify-content: space-between; background: transparent; backdrop-filter: none; }
.desktop-nav a { display: flex; min-height: 43px; padding: 0 14px; border-radius: 0; align-items: center; justify-content: center; gap: 4px; color: rgba(255,255,255,.76); font-size: .72rem; font-weight: 650; line-height: 1; transition: color .2s ease, transform .2s var(--ease); }
.desktop-nav a:hover, .desktop-nav a.active { color: white; background: transparent; box-shadow: none; }
.desktop-nav a:hover { transform: translateY(-1px); }
.mega-panel { position: absolute; top: 49px; right: 0; display: flex; width: 100%; min-height: 267px; padding: 13px 14px 15px; border: 1px solid rgba(255,255,255,.14); border-radius: 15px; flex-direction: column; color: white; background: linear-gradient(165deg, rgba(85,87,86,.98), rgba(52,54,53,.985)); box-shadow: inset 0 1px rgba(255,255,255,.1), 0 28px 70px rgba(0,0,0,.2); opacity: 0; clip-path: inset(0 0 100% 0 round 15px); transform: translateY(-5px); transform-origin: top right; visibility: hidden; transition: opacity .2s ease, clip-path .38s cubic-bezier(.23,1,.32,1), transform .32s cubic-bezier(.23,1,.32,1), visibility .2s; }
.mega-panel { pointer-events: none; }
.mega-panel.open, .header-dock:hover .mega-panel, .header-dock:focus-within .mega-panel { opacity: 1; clip-path: inset(0 0 0 0 round 15px); transform: none; visibility: visible; pointer-events: auto; }
.mega-columns { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.mega-columns > div { display: flex; flex-direction: column; }
.mega-columns a { display: flex; min-height: 33px; align-items: center; justify-content: space-between; gap: 8px; color: rgba(255,255,255,.62); font-size: .71rem; font-weight: 600; }
.mega-columns a:hover { color: white; }
.mega-actions { display: grid; margin-top: auto; padding-top: 12px; grid-template-columns: 1fr 1fr; gap: 7px; }
.mega-actions a { display: flex; min-height: 40px; padding: 0 15px; border-radius: 14px; justify-content: space-between; align-items: center; color: #262827; background: #f2f1ec; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .65rem; font-weight: 650; }
.mega-actions a:last-child { color: white; background: rgba(28,30,30,.42); }
.menu-button { display: none; }
.mobile-menu { display: none; }
@media (max-width: 960px) {
  .site-header { width: calc(100% - 28px); height: 78px; }
  .brand { top: 18px; left: 0; width: 130px; height: 42px; padding: 0 13px; border: 1px solid rgba(255,255,255,.18); border-radius: 14px; background: rgba(16,18,20,.72); backdrop-filter: blur(14px); }
  .brand img { width: 104px; }
  .header-dock { display: none; }
  .menu-button { position: absolute; z-index: 103; top: 17px; right: 0; display: flex; align-items: center; gap: 12px; padding: 11px 16px; border: 1px solid rgba(255,255,255,.18); border-radius: 999px; color: white; background: rgba(16,18,20,.76); backdrop-filter: blur(15px); }
  .mobile-menu { position: fixed; z-index: 101; top: 0; right: -14px; left: -14px; display: none; min-height: 100svh; padding: 108px 28px 28px; flex-direction: column; justify-content: space-between; color: white; background: var(--onyx); }
  .mobile-menu nav { display: flex; flex-direction: column; }
  .mobile-menu nav > a, .mobile-menu nav > button { display: flex; width: 100%; padding: 10px 0; border: 0; align-items: baseline; gap: 18px; color: white; background: none; font-size: clamp(2.15rem, 9.5vw, 3.6rem); font-weight: 300; line-height: 1; letter-spacing: -.05em; text-align: left; }
  .mobile-menu nav > a span, .mobile-menu nav > button span { width: 24px; color: var(--steel); font-size: .62rem; letter-spacing: 0; }
  .mobile-menu nav > button svg { margin-left: auto; transition: transform .35s; }
  .mobile-menu nav > button[aria-expanded=true] svg { transform: rotate(45deg); }
  .mobile-subnav { display: grid; max-height: 0; padding-left: 42px; overflow: hidden; transition: max-height .5s var(--ease), padding .5s var(--ease); }
  .mobile-subnav.open { max-height: 260px; padding-block: 8px 16px; }
  .mobile-subnav a { padding: 6px 0; color: rgba(255,255,255,.58); font-size: .85rem; }
  .mobile-menu-meta { display: flex; justify-content: space-between; color: rgba(255,255,255,.5); font-size: .68rem; }
  .mobile-menu-meta p { margin: 0; }
}
@media (max-width: 560px) { .mobile-menu { overflow-y: auto; } .mobile-menu-meta { display: block; } .mobile-menu-meta a { display: block; margin-top: 8px; } }
</style>
