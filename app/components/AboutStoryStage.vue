<template>
  <section ref="root" class="story-stage">
    <div class="story-sticky shell">
      <div class="story-media">
        <img v-for="(scene,index) in scenes" :key="scene.image" :src="scene.image" :alt="scene.alt" :class="{active:active===index}" loading="lazy" decoding="async">
        <div class="media-shade" />
        <div class="media-index" aria-hidden="true"><span>0{{ active+1 }}</span><i/><span>03</span></div>
      </div>
      <div class="story-copy">
        <p class="section-kicker">Nuestra manera de hacer</p>
        <div class="story-window">
          <article v-for="(scene,index) in scenes" :key="scene.title" :class="{active:active===index}" :aria-hidden="active!==index">
            <small>0{{ index+1 }} — {{ scene.label }}</small><h2>{{ scene.title }}</h2><p>{{ scene.copy }}</p>
          </article>
        </div>
        <div class="story-progress" aria-hidden="true"><i v-for="i in 3" :key="i"><b :style="barStyle(i-1)"/></i></div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { gsap } from 'gsap';import { ScrollTrigger } from 'gsap/ScrollTrigger';gsap.registerPlugin(ScrollTrigger)
const scenes=[
  {label:'Escuchar',title:'El desafío entra antes que la respuesta.',copy:'Partimos de una necesidad concreta, observamos el proceso y escuchamos a quienes conviven con él. La primera decisión técnica es comprender.',image:'/images/nosotros/nosotros1.png',alt:'Fachada industrial MAN-SER'},
  {label:'Entender',title:'La planta también forma parte del diseño.',copy:'Espacio, ritmo, interfaces, mantenimiento y seguridad definen la solución tanto como la pieza. Cada condición real tiene un lugar en el proyecto.',image:'/images/nosotros/nosotros3.png',alt:'Materiales dentro de la planta MAN-SER'},
  {label:'Hacer',title:'Ingeniería y oficio llegan juntos al resultado.',copy:'Diseño, fabricación y puesta a punto permanecen conectados para que cada decisión conserve su propósito hasta la entrega.',image:'/images/nosotros/nosotros5.png',alt:'Interior productivo de MAN-SER'},
]
const root=ref<HTMLElement|null>(null),active=ref(0),progress=ref(0);let ctx:gsap.Context|undefined
const barStyle=(index:number)=>({transform:`scaleX(${Math.min(1,Math.max(0,progress.value*3-index))})`})
onMounted(()=>{ctx=gsap.context(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;ScrollTrigger.create({trigger:root.value,start:'top top',end:'bottom bottom',scrub:.6,invalidateOnRefresh:true,onUpdate:self=>{progress.value=self.progress;active.value=Math.min(2,Math.floor(Math.min(.9999,self.progress)*3))}})},root.value??undefined)})
onBeforeUnmount(()=>ctx?.revert())
</script>
<style scoped>
.story-stage{position:relative;height:340svh;background:var(--paper)}.story-sticky{position:sticky;top:0;display:grid;height:100svh;padding-top:108px;padding-bottom:34px;grid-template-columns:minmax(0,1.16fr) minmax(360px,.72fr);gap:clamp(48px,7vw,105px)}.story-media{position:relative;min-width:0;height:100%;overflow:hidden;border-radius:clamp(28px,3.5vw,56px);background:#dde0df}.story-media img,.media-shade{position:absolute;inset:0;width:100%;height:100%}.story-media img{object-fit:cover;opacity:0;transform:scale(1.045);filter:blur(8px);transition:opacity .7s ease,transform 1.1s var(--ease),filter .7s ease}.story-media img.active{opacity:1;transform:scale(1);filter:blur(0)}.media-shade{background:linear-gradient(0deg,rgba(8,10,12,.4),transparent 55%);pointer-events:none}.media-index{position:absolute;right:27px;bottom:25px;left:27px;display:flex;align-items:center;gap:11px;color:rgba(255,255,255,.72);font-size:.62rem}.media-index i{height:1px;background:rgba(255,255,255,.38);flex:1}.story-copy{display:flex;padding:4vh 0 2vh;flex-direction:column}.story-window{position:relative;min-height:410px;margin-top:auto}.story-window article{position:absolute;inset:auto 0 0;visibility:hidden;opacity:0;transform:translateY(25px);filter:blur(10px);transition:opacity .45s ease,transform .68s var(--ease),filter .5s ease,visibility 0s linear .6s}.story-window article.active{visibility:visible;opacity:1;transform:none;filter:blur(0);transition-delay:.06s}.story-window small{color:var(--blue);font-size:.63rem;font-weight:650;letter-spacing:.09em;text-transform:uppercase}.story-window h2{max-width:590px;margin:17px 0 20px;font-size:clamp(2.7rem,4.7vw,5rem);font-weight:300;line-height:.94;letter-spacing:-.058em}.story-window p{max-width:510px;margin:0;color:#62676b;font-size:.88rem;line-height:1.7}.story-progress{display:grid;margin-top:35px;grid-template-columns:repeat(3,1fr);gap:6px}.story-progress i{height:2px;overflow:hidden;background:rgba(16,18,20,.13)}.story-progress b{display:block;width:100%;height:100%;background:var(--blue);transform-origin:left center}@media(max-width:900px){.story-sticky{padding-top:88px;grid-template-columns:1fr;grid-template-rows:minmax(290px,48vh) 1fr;gap:25px}.story-copy{padding:0}.story-window{min-height:260px}.story-window h2{font-size:clamp(2.3rem,7vw,4rem)}}@media(max-width:620px){.story-stage{height:310svh}.story-sticky{padding-top:76px;padding-bottom:18px;grid-template-rows:minmax(245px,38svh) 1fr;gap:20px}.story-media{border-radius:28px}.story-window{min-height:235px}.story-window h2{margin:9px 0 11px;font-size:clamp(2rem,10.4vw,3rem)}.story-window p{font-size:.76rem;line-height:1.52}.story-progress{margin-top:10px}}
</style>
