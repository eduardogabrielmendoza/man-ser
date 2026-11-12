<template>
  <NuxtLink :to="to" class="arrow-link">
    <span>{{ label }}</span>
    <span class="arrow-link-icon" aria-hidden="true"><PhArrowUpRight :size="18" /></span>
  </NuxtLink>
</template>

<script setup lang="ts">
import { PhArrowUpRight } from '@phosphor-icons/vue'
defineProps<{ to: string, label: string }>()
</script>
