<script setup lang="ts">
const props = defineProps<{ section: 'kategoriler' | 'koleksiyonlar' }>()
const emit = defineEmits<{ close: [] }>()

const catalog = useCatalogStore()

const columns = computed(() => {
  if (props.section === 'kategoriler') {
    return [
      { title: 'ÜRÜNLER', links: [{ label: 'TÜM ÜRÜNLER', to: '/koleksiyon/tum-urunler' }, ...catalog.productTypes.map(c => ({ label: c.name, to: `/koleksiyon/${c.slug}` }))] },
      { title: 'TEMALAR', links: catalog.themes.map(c => ({ label: c.name, to: `/koleksiyon/${c.slug}` })) },
    ]
  }
  return [
    { title: 'SERİLER', links: [...catalog.series.map(s => ({ label: s.name, to: `/seri/${s.slug}` })), { label: 'TÜM SERİLER', to: '/seri' }] },
    { title: 'KAMPANYALAR', links: [{ label: 'TÜM KAMPANYALAR', to: '/kampanyalar' }, { label: 'YENİ GELENLER', to: '/yeni-gelenler' }] },
  ]
})
</script>

<template>
  <div class="mega" role="region" :aria-label="section === 'kategoriler' ? 'Kategoriler' : 'Koleksiyonlar'">
    <div class="mega__inner container">
      <div v-for="col in columns" :key="col.title" class="mega__col">
        <p class="mega__title"><SectionMarker /> {{ col.title }}</p>
        <ul class="mega__list">
          <li v-for="link in col.links" :key="link.to">
            <NuxtLink :to="link.to" class="mega__link" @click="emit('close')">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </div>
  <div class="mega__backdrop" aria-hidden="true" @click="emit('close')" />
</template>

<style scoped>
.mega {
  position: absolute; left: 0; right: 0; top: 100%; z-index: 2;
  background: var(--c-surface-1); border-bottom: 1px solid var(--c-border);
}
.mega__inner { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; padding-block: 28px; }
.mega__title { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: var(--fs-sm); letter-spacing: var(--ls-caps); margin-bottom: 14px; }
.mega__list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 16px; }
.mega__link {
  display: block; padding: 10px 12px; font-size: var(--fs-sm); font-weight: 500; letter-spacing: var(--ls-caps);
  border: 1px solid var(--c-border); background: var(--c-surface-2);
  transition: border-color 0.15s var(--ease), color 0.15s var(--ease);
}
.mega__link:hover, .mega__link.router-link-active { border-color: var(--c-accent); color: var(--c-accent); }
.mega__backdrop { position: fixed; inset: var(--header-h) 0 0; background: var(--c-overlay); z-index: 1; }
</style>
