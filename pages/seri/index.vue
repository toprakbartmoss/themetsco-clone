<script setup lang="ts">
const catalog = useCatalogStore()

usePageSeo(() => ({
  title: 'Tüm Seriler',
  description: 'Anime, gaming ve film temalı özgün serilerimizi keşfet. Her seri için oversize tişört, hoodie ve daha fazlası.',
}))
</script>

<template>
  <div class="series container">
    <PageTitleBar title="TÜM SERİLER" :count="catalog.series.length" back-to="/" />

    <EmptyState v-if="!catalog.series.length" icon="alert" title="Seri bulunamadı" description="Seriler şu an yüklenemedi.">
      <BaseButton variant="secondary" to="/koleksiyon/tum-urunler">TÜM ÜRÜNLER</BaseButton>
    </EmptyState>

    <ul v-else class="series__grid">
      <li v-for="s in catalog.series" :key="s.slug">
        <NuxtLink :to="`/seri/${s.slug}`" class="series__card panel">
          <BaseImage :src="s.banner" :alt="s.name" ratio="16/9" />
          <div class="series__body">
            <BaseImage :src="s.logo" :alt="`${s.name} logosu`" ratio="1/1" class="series__logo" />
            <div class="series__text">
              <h2>{{ s.name }}</h2>
              <p>{{ s.tagline }}</p>
              <span v-if="s.productCount !== undefined" class="series__count">{{ s.productCount }} ÜRÜN</span>
            </div>
          </div>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.series { display: flex; flex-direction: column; gap: var(--gap); }
.series__grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--gap); list-style: none; padding: 0; margin: 0; }
.series__card { display: flex; flex-direction: column; height: 100%; border-radius: 0; }
.series__card:hover { border-color: var(--c-accent); }
.series__body { display: flex; gap: 12px; padding: 14px; align-items: center; }
.series__logo { width: 56px; flex: none; }
.series__text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.series__text h2 { font-size: var(--fs-md); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.series__text p { font-size: var(--fs-sm); color: var(--c-text-muted); }
.series__count { font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps); color: var(--c-accent); }
@media (min-width: 768px) { .series__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .series__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
