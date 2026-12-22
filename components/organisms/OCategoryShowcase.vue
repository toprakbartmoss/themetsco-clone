<script setup lang="ts">
import type { Category } from '~/types'

/** "ÜRÜN KATEGORİLERİ" görsel kutuları + TÜM ÜRÜNLER */
withDefaults(defineProps<{ title: string; categories: Category[]; showAll?: boolean }>(), { showAll: false })
</script>

<template>
  <section class="cs">
    <SectionHeader :title="title" />
    <div class="cs__grid">
      <CategoryTile v-for="c in categories" :key="c.slug" :title="c.name" :image="c.image" :to="`/koleksiyon/${c.slug}`" />
      <template v-if="showAll">
        <CategoryTile title="YENİ GELENLER" image="/img/photos/captain-static-oversize-hoodie-600.webp" to="/yeni-gelenler" />
        <CategoryTile title="TÜM ÜRÜNLER" image="/img/photos/pixel-warden-oversize-tshirt-600.webp" to="/koleksiyon/tum-urunler" />
      </template>
    </div>
  </section>
</template>

<style scoped>
.cs { display: flex; flex-direction: column; gap: var(--gap); }
.cs__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--gap); }
@media (min-width: 768px) { .cs__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

</style>
