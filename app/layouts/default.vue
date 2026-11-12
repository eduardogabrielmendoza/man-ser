<template>
  <div class="site-shell">
    <a class="skip-link" href="#main-content">Ir al contenido</a>
    <AppHeader />
    <main id="main-content">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
let removeRouteGuard: (() => void) | undefined

onMounted(() => {
  history.scrollRestoration = 'manual'
  removeRouteGuard = router.beforeEach(() => {
    window.scrollTo(0, 0)
  })
})

onBeforeUnmount(() => removeRouteGuard?.())
</script>

<style scoped>
.skip-link { position: fixed; z-index: 1000; top: 12px; left: 12px; padding: 10px 14px; color: white; background: var(--blue); transform: translateY(-160%); transition: transform .25s; }
.skip-link:focus { transform: none; }
</style>
