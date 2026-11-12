<template>
  <section class="client-section" aria-label="Clientes que confiaron en MAN-SER">
    <div class="shell client-heading">
      <p class="section-kicker">Confianza industrial</p>
      <p>Empresas que nos eligieron para acompañar sus procesos.</p>
    </div>
    <div class="client-rail">
      <div class="client-track">
        <template v-for="repeat in 2" :key="repeat">
          <div v-for="client in clientLogos" :key="`${repeat}-${client.src}`" class="client-logo">
            <img :src="client.src" :alt="repeat === 1 ? client.alt : ''" :aria-hidden="repeat === 2" loading="lazy">
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { clientLogos } from '~/data/site'
</script>
