<template>
  <footer ref="root" class="site-footer">
    <div class="footer-top shell">
      <div>
        <p class="section-kicker light">Conversemos</p>
        <h2>Una solución industrial comienza con una buena pregunta.</h2>
      </div>
      <NuxtLink to="/contacto" class="circle-link" aria-label="Ir a contacto"><PhArrowUpRight :size="28" weight="light" /></NuxtLink>
    </div>

    <div class="footer-directory shell">
      <div><p>Productos</p><NuxtLink v-for="product in products" :key="product.id" :to="`/productos#${product.id}`">{{ product.shortName }}</NuxtLink></div>
      <div><p>Servicios</p><NuxtLink v-for="service in services" :key="service.id" :to="`/servicios#${service.id}`">{{ service.name }}</NuxtLink></div>
      <div><p>MAN-SER</p><NuxtLink to="/nosotros">Nosotros</NuxtLink><NuxtLink to="/contacto">Contacto</NuxtLink><a :href="contact.instagram" target="_blank" rel="noreferrer">Instagram</a></div>
      <div><p>Legal</p><NuxtLink to="/politica-de-privacidad">Privacidad</NuxtLink><NuxtLink to="/terminos-de-uso">Términos de uso</NuxtLink><NuxtLink to="/politica-de-cookies">Cookies</NuxtLink></div>
      <div class="footer-contact"><p>Contacto</p><a :href="`mailto:${contact.email}`">{{ contact.email }}</a><a v-for="phone in contact.phones" :key="phone" :href="`tel:${phone.replaceAll(' ', '')}`">{{ phone }}</a><address>{{ contact.address }}<br>{{ contact.city }}</address></div>
    </div>

    <div class="footer-bottom shell">
      <p>© {{ new Date().getFullYear() }} MAN-SER. Industria argentina.</p>
      <span>Ingeniería / Fabricación / Servicio</span>
      <button type="button" @click="toTop">Volver arriba <PhArrowUp :size="14" /></button>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { PhArrowUp, PhArrowUpRight } from '@phosphor-icons/vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { contact } from '~/data/site'
import { products } from '~/data/products'
import { services } from '~/data/services'

gsap.registerPlugin(ScrollTrigger)

const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

const toTop = () => window.scrollTo({
  top: 0,
  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
})

onMounted(() => {
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.footer-top > *',
        { y: 40, autoAlpha: 0, filter: 'blur(11px)' },
        { y: 0, autoAlpha: 1, filter: 'blur(0px)', stagger: .045, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top 82%', end: 'top 52%', scrub: .72 } },
      )

    })
    return () => mm.revert()
  }, root.value ?? undefined)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.footer-directory { display: grid; padding: 70px 0 85px; grid-template-columns: 1fr 1fr .65fr .78fr 1.15fr; gap: clamp(28px,3vw,50px); }
.footer-directory > div { display: flex; flex-direction: column; align-items: flex-start; gap: 11px; }
.footer-directory p { margin: 0 0 10px; color: rgba(255,255,255,.35); font-size: .64rem; letter-spacing: .1em; text-transform: uppercase; }
.footer-directory a, .footer-directory address { color: rgba(255,255,255,.65); font-size: .8rem; line-height: 1.55; font-style: normal; }
.footer-directory a:hover { color: white; }
.footer-bottom span { text-align: center; }

@media (max-width: 980px) {
  .footer-directory { grid-template-columns: 1fr 1fr; }
  .footer-bottom span { display: none; }
}

@media (max-width: 520px) {
  .footer-directory { grid-template-columns: 1fr; gap: 36px; }
}
</style>
