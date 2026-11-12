<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (title) => title ? `${title} | MAN-SER` : 'MAN-SER | Soluciones industriales',
})
</script>
