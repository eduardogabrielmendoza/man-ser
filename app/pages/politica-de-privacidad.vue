<template>
  <LegalDocument
    kicker="Privacidad"
    title="Política de privacidad"
    code="LEGAL 01"
    summary="Cómo cuidamos la información que comparte con MAN-SER y qué derechos puede ejercer sobre sus datos."
    introduction="La información técnica merece el mismo cuidado que cada proyecto. Tratamos únicamente los datos necesarios para escuchar, responder y trabajar con responsabilidad."
    updated="30 de agosto de 2026"
    :sections="privacySections"
  />
</template>

<script setup lang="ts">
import { privacySections } from '~/data/legal'

useSeoMeta({
  title: 'Política de privacidad | MAN-SER',
  description: 'Conozca cómo MAN-SER obtiene, utiliza y protege los datos personales recibidos mediante este sitio web.',
})
</script>
