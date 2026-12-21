<script setup lang="ts">
import type { Banner, Guide, ProductSummary } from '~/types'

const { get } = useApi()
const catalog = useCatalogStore()

const { data, status, refresh } = await useAsyncData('home', async () => {
  const [banners, fresh, best, guides] = await Promise.all([
    get<Banner[]>('/banners', { placement: 'home-hero' }),
    get<ProductSummary[]>('/products/new', { limit: 12 }),
    get<ProductSummary[]>('/products/bestsellers', { limit: 12 }),
    get<Guide[]>('/guides'),
  ])
  return { banners: banners.data, fresh: fresh.data, best: best.data, guides: guides.data }
})

usePageSeo(() => ({
  title: 'Anime & Gaming Baskılı Oversize Tişört, Hoodie',
  description: 'Siparişe özel basılan oversize tişört, hoodie, eşofman ve şortlar. Anime, gaming, film ve dark art temalı yeni seriler.',
}))
</script>

<template>
  <div class="home container">
    <h1 class="sr-only">THEMETSCO — Baskılı oversize tişört ve hoodie</h1>

    <BaseSkeleton v-if="status === 'pending'" height="420px" />
    <EmptyState v-else-if="status === 'error'" icon="alert" title="İçerik yüklenemedi" description="Sunucuya ulaşılamadı.">
      <BaseButton variant="secondary" @click="refresh()">TEKRAR DENE</BaseButton>
    </EmptyState>
    <OHeroCarousel v-else-if="data" :banners="data.banners" />

    <OCategoryShowcase title="ÜRÜN KATEGORİLERİ" :categories="catalog.productTypes" show-all />

    <OProductCarousel title="YENİ GELENLER" :products="data?.fresh ?? []" :loading="status === 'pending'" link-to="/yeni-gelenler" />

    <section class="home__series">
      <SectionHeader title="SERİLER" link-to="/seri" />
      <div class="home__series-row">
        <NuxtLink v-for="s in catalog.series" :key="s.slug" :to="`/seri/${s.slug}`" class="home__series-item">
          <BaseImage :src="s.logo" :alt="s.name" ratio="1/1" />
          <span>{{ s.name }}</span>
        </NuxtLink>
      </div>
    </section>

    <OProductCarousel title="EN ÇOK SATANLAR" :products="data?.best ?? []" :loading="status === 'pending'" link-to="/koleksiyon/tum-urunler?sirala=cok-satan" />

    <OCategoryShowcase title="KOLEKSİYONLAR" :categories="catalog.themes.slice(0, 9)" />

    <section v-if="data?.guides.length" class="home__guides">
      <SectionHeader title="BEDEN, BASKI VE KOMBİN REHBERİ" link-to="/rehber" />
      <div class="home__guides-grid">
        <NuxtLink v-for="g in data.guides" :key="g.slug" :to="`/rehber/${g.slug}`" class="home__guide panel">
          <BaseImage :src="g.cover" :alt="g.title" ratio="16/9" />
          <div class="home__guide-body">
            <h3>{{ g.title }}</h3>
            <p>{{ g.excerpt }}</p>
          </div>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home { display: flex; flex-direction: column; gap: var(--gap); }
.home__series { display: flex; flex-direction: column; gap: var(--gap); }
.home__series-row { display: grid; grid-auto-flow: column; grid-auto-columns: 120px; gap: var(--gap); overflow-x: auto; scrollbar-width: none; }
.home__series-item { display: flex; flex-direction: column; gap: 8px; padding: 8px; border: 1px solid var(--c-border); background: var(--c-surface-1); text-align: center; font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps); }
.home__series-item:hover { border-color: var(--c-accent); color: var(--c-accent); }
.home__guides { display: flex; flex-direction: column; gap: var(--gap); }
.home__guides-grid { display: grid; gap: var(--gap); }
.home__guide:hover { border-color: var(--c-accent); }
.home__guide-body { display: flex; flex-direction: column; gap: 6px; padding: 14px; }
.home__guide-body h3 { font-size: var(--fs-md); text-transform: uppercase; }
.home__guide-body p { font-size: var(--fs-sm); color: var(--c-text-muted); }
@media (min-width: 768px) { .home__guides-grid { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1200px) { .home__series-row { grid-auto-flow: row; grid-template-columns: repeat(10, 1fr); } }
</style>
