<template>
  <div ref="page" class="services-page">
    <div class="hero-cover-stack">
      <ServicesHero />
      <section class="services-intro editorial-intro">
        <div class="shell">
          <p class="section-kicker intro-reveal">Fabricación integral</p>
          <p class="intro-copy intro-reveal">Un mismo equipo para diseñar, cortar, conformar, unir y mecanizar. <span>Menos fricción entre etapas. Más control sobre el resultado.</span></p>
          <div class="intro-facts">
            <span class="intro-reveal"><strong>05</strong> capacidades conectadas</span>
            <span class="intro-reveal"><strong>01</strong> responsable de principio a fin</span>
            <span class="intro-reveal"><strong>360°</strong> lectura del proceso</span>
          </div>
        </div>
      </section>
    </div>

    <section id="capacidades" class="services-heading">
      <div class="shell services-heading-grid">
        <p class="section-kicker heading-reveal">Servicios MAN-SER</p>
        <h2 class="heading-reveal">La capacidad se demuestra <span>en cada etapa.</span></h2>
        <p class="heading-reveal">Deslice para avanzar cuadro a cuadro. Cada servicio permanecerá en pantalla hasta completar su proceso y revelar toda la información técnica.</p>
      </div>
    </section>

    <div class="service-journey">
      <ServiceSequenceChapter v-for="(story, index) in serviceStories" :id="story.serviceId" :key="story.id" :story="story" :index="index" />
    </div>

    <section class="service-outro">
      <div class="shell service-outro-grid">
        <p class="section-kicker outro-reveal">Trabajo conectado</p>
        <div class="outro-reveal">
          <h2>La precisión también está en cómo se coordinan las etapas.</h2>
          <p>Podemos intervenir en un proceso puntual o integrar el recorrido completo alrededor de su necesidad.</p>
          <ArrowLink to="/contacto" label="Presentar un proyecto" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { serviceStories } from '~/data/serviceStories'
gsap.registerPlugin(ScrollTrigger)
const page=ref<HTMLElement|null>(null);let ctx:gsap.Context|undefined
useSeoMeta({title:'Servicios industriales',description:'Recorra en movimiento los servicios de corte plasma HD, punzonado CNC, plegado, soldadura, mecanizado y diseño industrial MAN-SER.',ogTitle:'Servicios industriales MAN-SER',ogDescription:'Cinco capacidades productivas conectadas por un mismo equipo.'})
onMounted(()=>{ctx=gsap.context(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const reveal=(selector:string,trigger:string,start:string,end:string)=>gsap.fromTo(selector,{y:34,autoAlpha:0,filter:'blur(11px)'},{y:0,autoAlpha:1,filter:'blur(0px)',stagger:.04,ease:'none',scrollTrigger:{trigger,start,end,scrub:.7,invalidateOnRefresh:true}})
  reveal('.intro-reveal','.services-intro','top 82%','top 48%')
  reveal('.heading-reveal','.services-heading','top 83%','top 50%')
  reveal('.outro-reveal','.service-outro','top 84%','top 54%')
});return()=>mm.revert()},page.value??undefined)})
onBeforeUnmount(()=>ctx?.revert())
</script>

<style scoped>
.services-page{overflow:clip;background:var(--paper)}.hero-cover-stack{position:relative;background:var(--paper)}.hero-cover-stack :deep(.services-hero){position:sticky;top:0}.services-intro{position:relative;z-index:2;padding-bottom:90px;border-radius:58px 58px 0 0;box-shadow:0 -18px 60px rgba(15,18,20,.06)}.intro-facts{display:grid;margin-top:90px;padding-top:26px;border-top:1px solid var(--line);grid-template-columns:repeat(3,1fr);gap:30px;color:#686d70;font-size:.73rem}.intro-facts span{display:flex;align-items:baseline;gap:12px}.intro-facts strong{color:var(--onyx);font-size:2.3rem;font-weight:300;letter-spacing:-.05em}.services-heading{position:relative;z-index:2;padding:clamp(115px,13vw,180px) 0 90px;scroll-margin-top:90px;background:var(--paper)}.services-heading-grid{display:grid;grid-template-columns:.48fr 1.08fr .5fr;gap:clamp(40px,6vw,90px);align-items:end}.services-heading h2{margin:0;font-size:clamp(3.1rem,6vw,6.2rem);font-weight:300;line-height:.93;letter-spacing:-.059em}.services-heading h2 span{color:var(--steel)}.services-heading p:last-child{margin:0;color:#62676b;line-height:1.68}.service-journey{position:relative;background:var(--onyx)}.service-outro{position:relative;z-index:2;padding:clamp(110px,13vw,180px) 0;background:var(--paper)}.service-outro-grid{display:grid;grid-template-columns:.5fr 1.2fr;gap:clamp(50px,8vw,130px);align-items:start}.service-outro h2{max-width:940px;margin:0;font-size:clamp(3rem,6vw,6rem);font-weight:300;line-height:.94;letter-spacing:-.058em}.service-outro div>p{max-width:520px;margin:30px 0;color:#62676b;line-height:1.65}@media(max-width:900px){.hero-cover-stack :deep(.services-hero){position:relative;top:auto}.services-intro{border-radius:30px 30px 0 0}.services-heading-grid,.service-outro-grid{grid-template-columns:1fr;gap:27px}.services-heading p:last-child{max-width:520px}}@media(max-width:620px){.services-intro{padding-bottom:76px}.intro-facts{grid-template-columns:1fr;margin-top:54px}.intro-facts strong{font-size:2rem}.services-heading{padding:92px 0 66px}.services-heading h2,.service-outro h2{font-size:clamp(2.7rem,12.5vw,4.25rem)}.service-outro{padding:92px 0}}
</style>
