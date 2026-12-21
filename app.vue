<script setup lang="ts">
// menü / kategori / seri listeleri her sayfada (header, mega menü) gerekli
const catalog = useCatalogStore()
await useAsyncData('catalog', () => catalog.ensureLoaded().then(() => true))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
