<template>
  <LegalDocument
    kicker="Tecnología y control"
    title="Política de cookies"
    code="LEGAL 03"
    summary="Qué tecnologías puede utilizar el sitio, para qué sirven y cómo puede administrarlas desde su dispositivo."
    introduction="Preferimos una experiencia directa y transparente. Este sitio no utiliza actualmente cookies propias para publicidad, perfilado o analítica de marketing."
    updated="30 de agosto de 2026"
    :sections="cookieSections"
  />
</template>

<script setup lang="ts">
import { cookieSections } from '~/data/legal'

useSeoMeta({
  title: 'Política de cookies | MAN-SER',
  description: 'Información sobre cookies, tecnologías esenciales y contenidos de terceros utilizados en el sitio de MAN-SER.',
})
</script>
