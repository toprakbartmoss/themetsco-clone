<script setup lang="ts">
// Ödeme akışının üst rotası: adım sayfaları <NuxtPage /> içinde gösterilir.
// Middleware sırası önemli: önce giriş, sonra sepet dolu mu, sonra adım sırası.
definePageMeta({
  layout: 'checkout',
  middleware: ['auth', 'cart-not-empty', 'checkout-step'],
})
useHead({ title: 'Ödeme', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <NuxtPage />
</template>
