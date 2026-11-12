<template>
  <section ref="root" class="immersive-hero dark-section">
    <img class="immersive-media" :src="image" :alt="imageAlt" fetchpriority="high" decoding="async">
    <div class="immersive-scrim" />
    <div class="immersive-content shell">
      <div class="immersive-copy">
        <p class="section-kicker light">{{ kicker }}</p>
        <h1>{{ title }} <em>{{ accent }}</em></h1>
        <p>{{ lede }}</p>
        <a class="hero-cue" :href="target"><span>{{ cue }}</span><i aria-hidden="true">↓</i></a>
      </div>
      <div class="hero-coordinate" aria-hidden="true"><span>MAN-SER</span><i /><span>CÓRDOBA · AR</span></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
defineProps<{ kicker:string; title:string; accent:string; lede:string; image:string; imageAlt:string; target:string; cue:string }>()
const root=ref<HTMLElement|null>(null);let ctx:gsap.Context|undefined
onMounted(()=>{ctx=gsap.context(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.timeline({defaults:{ease:'power3.out'}}).from('.immersive-media',{autoAlpha:0,filter:'blur(5px)',duration:1.35,ease:'power2.out'}).from('.immersive-copy > *',{y:48,autoAlpha:0,filter:'blur(9px)',stagger:.075,duration:.92},'-=.92').from('.hero-coordinate',{x:24,autoAlpha:0,duration:.7},'-=.72')
  gsap.to('.immersive-media',{scale:1.04,yPercent:6,ease:'none',scrollTrigger:{trigger:root.value,start:'top top',end:'bottom top',scrub:.75}})
  gsap.to('.immersive-copy',{yPercent:10,autoAlpha:0,ease:'none',scrollTrigger:{trigger:root.value,start:'48% top',end:'bottom top',scrub:.72}})
  gsap.to(root.value,{borderBottomLeftRadius:72,borderBottomRightRadius:72,ease:'none',scrollTrigger:{trigger:root.value,start:'40% top',end:'bottom top',scrub:.6}})
});return()=>mm.revert()},root.value??undefined)})
onBeforeUnmount(()=>ctx?.revert())
</script>

<style scoped>
.immersive-hero{position:relative;min-height:100svh;overflow:hidden;isolation:isolate}.immersive-media{position:absolute;z-index:-2;inset:-5% 0;width:100%;height:110%;object-fit:cover}.immersive-scrim{position:absolute;z-index:-1;inset:0;background:radial-gradient(circle at 73% 38%,transparent 0,rgba(7,9,11,.08) 28%,rgba(7,9,11,.73) 82%),linear-gradient(0deg,rgba(7,9,11,.93),rgba(7,9,11,.03) 68%)}.immersive-content{position:relative;display:flex;min-height:100svh;padding-top:130px;padding-bottom:70px;align-items:flex-end}.immersive-copy{max-width:940px}.immersive-copy h1{max-width:940px;margin:20px 0 25px;font-size:clamp(3.35rem,6.2vw,6.9rem);font-weight:300;line-height:.91;letter-spacing:-.062em;text-wrap:balance}.immersive-copy h1 em{color:rgba(255,255,255,.48);font-style:normal}.immersive-copy>p:nth-of-type(2){max-width:570px;margin:0;color:rgba(255,255,255,.7);font-size:clamp(.92rem,1.08vw,1.08rem);line-height:1.65}.hero-cue{display:flex;width:max-content;margin-top:34px;align-items:center;gap:16px;color:rgba(255,255,255,.86);font-size:.78rem}.hero-cue i{display:grid;width:42px;height:42px;border:1px solid rgba(255,255,255,.28);border-radius:50%;place-items:center;font-style:normal;transition:color .3s,background .3s,transform .45s var(--ease)}.hero-cue:hover i{color:var(--onyx);background:white;transform:translateY(4px)}.hero-coordinate{position:absolute;right:0;bottom:78px;display:flex;width:min(290px,23vw);align-items:center;gap:12px;color:rgba(255,255,255,.48);font-size:.58rem;letter-spacing:.095em}.hero-coordinate i{height:1px;background:rgba(255,255,255,.25);flex:1}@media(max-width:800px){.immersive-content{padding-top:112px;padding-bottom:68px}.immersive-copy h1{font-size:clamp(3rem,12vw,5.2rem)}.immersive-media{object-position:62% center}.immersive-scrim{background:linear-gradient(0deg,rgba(7,9,11,.95),rgba(7,9,11,.13) 77%)}.hero-coordinate{display:none}}@media(max-width:480px){.immersive-copy h1{font-size:clamp(2.82rem,13.3vw,4.2rem)}}
</style>
