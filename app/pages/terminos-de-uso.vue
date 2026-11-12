<template>
  <LegalDocument
    kicker="Condiciones"
    title="Términos de uso"
    code="LEGAL 02"
    summary="Las condiciones que ordenan el acceso al sitio, el alcance de su contenido y el uso responsable de la información publicada."
    introduction="Un marco claro permite que la información cumpla su propósito: presentar capacidades, facilitar una conversación y construir relaciones responsables."
    updated="30 de agosto de 2026"
    :sections="termsSections"
  />
</template>

<script setup lang="ts">
import { termsSections } from '~/data/legal'

useSeoMeta({
  title: 'Términos de uso | MAN-SER',
  description: 'Condiciones de acceso y utilización del sitio web de MAN-SER.',
})
</script>
