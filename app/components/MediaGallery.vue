<template>
  <div class="gallery-grid">
    <button
      v-for="(image, index) in images"
      :key="image.src"
      class="gallery-item"
      type="button"
      :aria-label="`Ampliar ${image.alt}`"
      @click="open(index)"
    >
      <img :src="image.src" :alt="image.alt" loading="lazy" decoding="async">
      <span><PhArrowsOut :size="18" /></span>
    </button>
  </div>

  <Teleport to="body">
    <dialog ref="dialog" class="lightbox" @click="onBackdrop" @close="active = 0">
      <div class="lightbox-inner">
        <button class="lightbox-close" type="button" aria-label="Cerrar imagen" @click="close"><PhX :size="24" /></button>
        <button class="lightbox-nav prev" type="button" aria-label="Imagen anterior" @click="step(-1)"><PhArrowLeft :size="24" /></button>
        <img :src="images[active]?.src" :alt="images[active]?.alt">
        <button class="lightbox-nav next" type="button" aria-label="Imagen siguiente" @click="step(1)"><PhArrowRight :size="24" /></button>
        <p>{{ images[active]?.alt }} <span>{{ active + 1 }} / {{ images.length }}</span></p>
      </div>
    </dialog>
  </Teleport>
</template>

<script setup lang="ts">
import { PhArrowLeft, PhArrowRight, PhArrowsOut, PhX } from '@phosphor-icons/vue'
import type { GalleryImage } from '~/types/site'

const props = defineProps<{ images: GalleryImage[] }>()
const dialog = ref<HTMLDialogElement | null>(null)
const active = ref(0)

const open = (index: number) => {
  active.value = index
  dialog.value?.showModal()
}
const close = () => dialog.value?.close()
const step = (direction: number) => {
  active.value = (active.value + direction + props.images.length) % props.images.length
}
const onBackdrop = (event: MouseEvent) => {
  if (event.target === dialog.value) close()
}
</script>

<style scoped>
.gallery-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 18px; }
.gallery-item { position: relative; min-height: 360px; overflow: hidden; border: 0; border-radius: 28px; grid-column: span 4; background: #e6e5df; cursor: zoom-in; }
.gallery-item:nth-child(5n + 1), .gallery-item:nth-child(5n + 2) { grid-column: span 6; min-height: 480px; }
.gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--ease); }
.gallery-item:hover img { transform: scale(1.035); }
.gallery-item > span { position: absolute; right: 18px; bottom: 18px; display: grid; width: 42px; height: 42px; border-radius: 50%; place-items: center; color: white; background: rgba(16,18,20,.68); backdrop-filter: blur(12px); }
.lightbox { width: 100vw; max-width: none; height: 100vh; max-height: none; margin: 0; padding: 0; border: 0; color: white; background: rgba(8,10,12,.96); }
.lightbox::backdrop { background: rgba(8,10,12,.82); }
.lightbox-inner { position: relative; display: grid; width: 100%; height: 100%; padding: 50px 90px; place-items: center; }
.lightbox img { max-width: 100%; max-height: calc(100vh - 150px); object-fit: contain; }
.lightbox button { position: absolute; z-index: 2; display: grid; width: 52px; height: 52px; border: 1px solid rgba(255,255,255,.2); border-radius: 50%; place-items: center; color: white; background: rgba(16,18,20,.5); cursor: pointer; }
.lightbox-close { top: 24px; right: 24px; }
.lightbox-nav { top: 50%; transform: translateY(-50%); }
.lightbox-nav.prev { left: 24px; }
.lightbox-nav.next { right: 24px; }
.lightbox p { position: absolute; right: 90px; bottom: 20px; left: 90px; display: flex; justify-content: space-between; margin: 0; color: rgba(255,255,255,.58); font-size: .75rem; }
@media (max-width: 780px) {
  .gallery-item, .gallery-item:nth-child(5n + 1), .gallery-item:nth-child(5n + 2) { min-height: 330px; grid-column: span 12; }
  .lightbox-inner { padding: 70px 14px; }
  .lightbox-nav { top: auto; bottom: 22px; }
  .lightbox-nav.prev { left: 14px; }
  .lightbox-nav.next { right: 14px; }
  .lightbox p { display: none; }
}
</style>
