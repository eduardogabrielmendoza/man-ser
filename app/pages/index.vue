<template>
  <div ref="page" class="home-page">
    <div class="hero-cover-stack">
      <HomeHero />

      <section class="editorial-intro home-intro">
        <div class="shell">
          <p class="section-kicker intro-reveal">MAN-SER</p>
          <p class="intro-copy intro-reveal">Resolvemos desafíos de producción con ingeniería, fabricación y servicio. <span>Desde Córdoba, conectamos cada etapa para que la industria avance.</span></p>
          <div class="intro-facts">
            <span class="intro-reveal"><strong>3</strong> líneas de producto</span>
            <span class="intro-reveal"><strong>5</strong> capacidades integradas</span>
            <span class="intro-reveal"><strong>1</strong> equipo de principio a fin</span>
          </div>
        </div>
      </section>
    </div>

    <HomeProductStage />

    <section class="plant-intro">
      <div class="shell plant-intro-grid">
        <p class="section-kicker plant-reveal">Nuestra planta</p>
        <h2 class="plant-reveal">La capacidad también se construye.</h2>
        <p class="plant-reveal">Deslice para recorrer el proceso real que convirtió un terreno en la planta industrial de MAN-SER.</p>
      </div>
    </section>
    <TimelapseSequence />

    <ProcessNarrative />
    <TrustServices />

    <section class="cta-panel">
      <div class="cta-panel-inner shell">
        <p class="section-kicker light cta-reveal">Próximo proyecto</p>
        <div class="cta-copy cta-reveal"><h2>Hagamos que su proceso avance.</h2><p>Cuéntenos el desafío. Podemos acompañarlo desde el análisis hasta la fabricación.</p><ArrowLink to="/contacto" label="Iniciar una consulta" /></div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const page=ref<HTMLElement|null>(null);let ctx:gsap.Context|undefined
useSeoMeta({title:'Soluciones industriales',description:'MAN-SER diseña y fabrica productos y soluciones industriales en Córdoba, Argentina.',ogTitle:'MAN-SER | Soluciones industriales',ogDescription:'Ingeniería, fabricación y servicio para procesos industriales.'})
onMounted(()=>{ctx=gsap.context(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion:no-preference)',()=>{
  const revealGroup=(selector:string,trigger:string,start='top 84%',end='top 58%')=>{
    gsap.fromTo(selector,{y:34,autoAlpha:0,filter:'blur(12px)'},{y:0,autoAlpha:1,filter:'blur(0px)',stagger:.035,ease:'none',scrollTrigger:{trigger,start,end,scrub:.72,invalidateOnRefresh:true}})
  }
  revealGroup('.intro-reveal','.home-intro','top 82%','top 48%')
  revealGroup('.plant-reveal','.plant-intro','top 84%','top 52%')
  revealGroup('.cta-reveal','.cta-panel','top 86%','top 58%')
});return()=>mm.revert()},page.value??undefined)})
onBeforeUnmount(()=>ctx?.revert())
</script>

<style scoped>
.hero-cover-stack{position:relative;background:var(--paper)}.hero-cover-stack :deep(.home-hero){position:sticky;top:0}.home-intro{position:relative;z-index:2;padding-bottom:80px;border-radius:56px 56px 0 0;box-shadow:0 -18px 60px rgba(15,18,20,.055)}.intro-facts{display:grid;margin-top:90px;padding-top:26px;border-top:1px solid var(--line);grid-template-columns:repeat(3,1fr);gap:30px;color:#686d70;font-size:.75rem}.intro-facts span{display:flex;align-items:baseline;gap:12px}.intro-facts strong{color:var(--onyx);font-size:2.4rem;font-weight:300;letter-spacing:-.05em}.plant-intro{position:relative;padding:clamp(120px,13vw,180px) 0 82px;background:var(--paper)}.plant-intro-grid{display:grid;grid-template-columns:.5fr 1.1fr .55fr;gap:50px;align-items:end}.plant-intro h2{margin:0;font-size:clamp(3rem,6vw,6.1rem);font-weight:300;line-height:.94;letter-spacing:-.058em}.plant-intro p:last-child{margin:0;color:#62676b;line-height:1.65}.cta-panel{position:relative;z-index:1;margin:0;border-radius:0;box-shadow:none}.cta-panel-inner{align-items:start}.cta-copy{min-width:0}.cta-copy h2{max-width:900px;font-size:clamp(3rem,6.1vw,6.4rem);line-height:.94}.cta-copy p{max-width:480px;margin:30px 0 34px}@media(max-width:800px){.hero-cover-stack :deep(.home-hero){position:relative;top:auto}.home-intro{border-radius:28px 28px 0 0}.intro-facts{grid-template-columns:1fr;margin-top:54px}.plant-intro{padding:96px 0 58px}.plant-intro-grid{grid-template-columns:1fr;gap:25px}.cta-copy p{margin-top:24px}}@media(max-width:520px){.intro-facts strong{font-size:2rem}}
</style>
