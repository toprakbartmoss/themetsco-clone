<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
const title = computed(() => (is404.value ? 'Aradığın sayfayı bulamadık' : 'Bir şeyler ters gitti'))
const text = computed(() => (is404.value
  ? 'Sayfa taşınmış ya da hiç var olmamış olabilir.'
  : 'Beklenmeyen bir hata oluştu. Lütfen biraz sonra tekrar dene.'))

useHead({ title: () => (is404.value ? 'Sayfa bulunamadı' : 'Hata') })

const popular = [
  { label: 'Oversize Tişört', to: '/koleksiyon/oversize-tshirt' },
  { label: 'Oversize Hoodie', to: '/koleksiyon/oversize-hoodie' },
  { label: 'Eşofman', to: '/koleksiyon/sweatpant-jogger' },
  { label: 'Şort', to: '/koleksiyon/short' },
  { label: 'Anime', to: '/koleksiyon/anime' },
  { label: 'Yeni Gelenler', to: '/yeni-gelenler' },
]

const goHome = () => clearError({ redirect: '/' })
const goShop = () => clearError({ redirect: '/koleksiyon/tum-urunler' })
</script>

<template>
  <div class="err-page">
    <TheHeader />
    <main id="main" class="err container">
      <p class="err__code">{{ error.statusCode }}</p>
      <h1 class="err__title">{{ title }}</h1>
      <p class="err__text">{{ text }}</p>
      <div class="err__actions">
        <BaseButton size="lg" @click="goHome">ANA SAYFAYA DÖN</BaseButton>
        <BaseButton size="lg" variant="outline" @click="goShop">ALIŞVERİŞE DEVAM ET</BaseButton>
      </div>
      <nav v-if="is404" class="err__popular" aria-label="Popüler kategoriler">
        <p class="err__popular-title">Popüler kategoriler</p>
        <ul class="err__links">
          <li v-for="p in popular" :key="p.to">
            <a :href="p.to" class="err__link" @click.prevent="clearError({ redirect: p.to })">{{ p.label }}</a>
          </li>
        </ul>
      </nav>
    </main>
    <TheFooter />
  </div>
</template>

<style scoped>
.err-page { display: flex; flex-direction: column; min-height: 100vh; }
.err { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding-block: 56px; text-align: center; }
.err__code { font-size: clamp(5rem, 22vw, 11rem); font-weight: 700; line-height: 1; color: var(--c-accent); letter-spacing: var(--ls-caps); }
.err__title { font-size: var(--fs-xl); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.err__text { max-width: 460px; color: var(--c-text-muted); line-height: 1.6; }
.err__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 8px; }
.err__popular { margin-top: 24px; }
.err__popular-title { margin-bottom: 12px; font-size: var(--fs-xs); font-weight: 600; text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-text-dim); }
.err__links { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.err__link { display: block; padding: 9px 14px; font-size: var(--fs-sm); background: var(--c-surface-2); border: 1px solid var(--c-border); color: var(--c-text); }
.err__link:hover { border-color: var(--c-accent); color: var(--c-accent); }
@media (min-width: 768px) { .err__title { font-size: var(--fs-2xl); } }
</style>
