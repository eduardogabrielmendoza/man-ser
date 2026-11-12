<template>
  <section ref="root" class="services-hero dark-section">
    <img class="services-hero-media" src="/service-sequences/welding/poster.webp" alt="Proceso de soldadura industrial MAN-SER" fetchpriority="high" decoding="async">
    <div class="services-hero-scrim" />
    <div class="services-hero-content shell">
      <div class="services-hero-copy">
        <p class="section-kicker light">Capacidad técnica</p>
        <h1>Procesos conectados para fabricar <em>con precisión.</em></h1>
        <p>Del primer relevamiento a la última terminación: cinco capacidades coordinadas por un mismo equipo.</p>
        <a class="hero-cue" href="#capacidades"><span>Recorrer los servicios</span><i aria-hidden="true">↓</i></a>
      </div>
      <div class="hero-index" aria-hidden="true"><span>01</span><i /><span>05</span></div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const root=ref<HTMLElement|null>(null);let ctx:gsap.Context|undefined
onMounted(()=>{ctx=gsap.context(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.timeline({defaults:{ease:'power3.out'}}).from('.services-hero-media',{autoAlpha:0,filter:'blur(5px)',duration:1.35,ease:'power2.out'}).from('.services-hero-copy > *',{y:46,autoAlpha:0,filter:'blur(8px)',stagger:.075,duration:.9},'-=.92').from('.hero-index',{autoAlpha:0,x:22,duration:.7},'-=.7')
  gsap.to('.services-hero-media',{scale:1.04,yPercent:5,ease:'none',scrollTrigger:{trigger:root.value,start:'top top',end:'bottom top',scrub:.75}})
  gsap.to('.services-hero-copy',{yPercent:9,autoAlpha:0,ease:'none',scrollTrigger:{trigger:root.value,start:'48% top',end:'bottom top',scrub:.7}})
  gsap.to(root.value,{borderBottomLeftRadius:72,borderBottomRightRadius:72,ease:'none',scrollTrigger:{trigger:root.value,start:'40% top',end:'bottom top',scrub:.6}})
});return()=>mm.revert()},root.value??undefined)})
onBeforeUnmount(()=>ctx?.revert())
</script>
<style scoped>
.services-hero{position:relative;min-height:100svh;overflow:hidden;isolation:isolate}.services-hero-media{position:absolute;z-index:-2;inset:-5% 0;width:100%;height:110%;object-fit:cover}.services-hero-scrim{position:absolute;z-index:-1;inset:0;background:radial-gradient(circle at 72% 40%,transparent 0,rgba(7,9,11,.08) 27%,rgba(7,9,11,.72) 80%),linear-gradient(0deg,rgba(7,9,11,.92),rgba(7,9,11,.03) 68%)}.services-hero-content{position:relative;display:flex;min-height:100svh;padding-top:130px;padding-bottom:70px;align-items:flex-end}.services-hero-copy{max-width:920px}.services-hero h1{max-width:920px;margin:20px 0 25px;font-size:clamp(3.3rem,6vw,6.65rem);font-weight:300;line-height:.92;letter-spacing:-.06em;text-wrap:balance}.services-hero h1 em{color:rgba(255,255,255,.48);font-style:normal}.services-hero-copy>p:nth-of-type(2){max-width:550px;margin:0;color:rgba(255,255,255,.72);font-size:clamp(.92rem,1.1vw,1.08rem);line-height:1.65}.hero-cue{display:flex;width:max-content;margin-top:34px;align-items:center;gap:16px;color:rgba(255,255,255,.86);font-size:.78rem}.hero-cue i{display:grid;width:42px;height:42px;border:1px solid rgba(255,255,255,.27);border-radius:50%;place-items:center;font-style:normal;transition:color .3s ease,background .3s ease,transform .45s var(--ease)}.hero-cue:hover i{color:var(--onyx);background:white;transform:translateY(4px)}.hero-index{position:absolute;right:0;bottom:78px;display:flex;width:min(270px,22vw);align-items:center;gap:12px;color:rgba(255,255,255,.52);font-size:.64rem;letter-spacing:.08em}.hero-index i{height:1px;background:rgba(255,255,255,.28);flex:1}@media(max-width:800px){.services-hero-content{padding-top:112px;padding-bottom:68px}.services-hero h1{font-size:clamp(3rem,12vw,5.2rem)}.services-hero-media{object-position:60% center}.services-hero-scrim{background:linear-gradient(0deg,rgba(7,9,11,.95),rgba(7,9,11,.16) 75%)}.hero-index{display:none}}@media(max-width:480px){.services-hero h1{font-size:clamp(2.8rem,13.2vw,4.15rem)}}
</style>
