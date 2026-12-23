<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Giriş Yap', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const route = useRoute()
const toast = useToast()

async function onSuccess() {
  toast.success('Hoş geldin! Giriş yapıldı.')
  await navigateTo(safeRedirect(route.query.redirect))
}
</script>

<template>
  <OLoginForm intro="Siparişlerini takip et, adreslerini kaydet, istek listeni hesabında sakla." @success="onSuccess">
    <template #links>
      <NuxtLink to="/sifremi-unuttum">Şifremi unuttum</NuxtLink>
      <NuxtLink to="/uye-ol">Hesabın yok mu? <strong>Üye ol</strong></NuxtLink>
    </template>
  </OLoginForm>
</template>
