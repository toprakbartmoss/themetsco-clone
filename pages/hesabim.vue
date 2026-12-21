<script setup lang="ts">
definePageMeta({ layout: 'account' })
useHead({ title: 'Hesabım', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const auth = useAuthStore()
const route = useRoute()
const loginTo = computed(() => ({ path: '/giris', query: { redirect: route.fullPath } }))
</script>

<template>
  <div v-if="!auth.ready" class="wait" role="status">
    <BaseSpinner :size="32" label="Hesap yükleniyor" />
  </div>

  <section v-else-if="!auth.isLoggedIn" class="guest panel">
    <BaseLogo class="guest__logo" />
    <h1 class="guest__title">HESABIM</h1>
    <p class="guest__text">Siparişlerini takip et, adreslerini kaydet. Giriş yaptığında istek listen hesabında saklanır.</p>
    <div class="guest__actions">
      <BaseButton :to="$router.resolve(loginTo).href">GİRİŞ YAP</BaseButton>
      <BaseButton to="/uye-ol" variant="outline">ÜYE OL</BaseButton>
    </div>
    <NuxtLink to="/bilgi/kvkk" class="guest__kvkk">KVKK Aydınlatma Metni</NuxtLink>
  </section>

  <NuxtPage v-else />
</template>

<style scoped>
.wait { display: grid; place-items: center; min-height: 240px; }
.guest { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 48px 24px; text-align: center; }
.guest__title { font-size: var(--fs-xl); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.guest__text { max-width: 420px; font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.6; }
.guest__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.guest__kvkk { font-size: var(--fs-xs); color: var(--c-text-dim); text-decoration: underline; }
.guest__kvkk:hover { color: var(--c-accent); }
</style>
