<script setup lang="ts">
import type { Category } from '~/types'

/** "ÜRÜN KATEGORİLERİ" görsel kutuları + TÜM ÜRÜNLER */
defineProps<{ title: string; categories: Category[] }>()
</script>

<template>
  <section class="cs">
    <SectionHeader :title="title" />
    <div class="cs__grid">
      <CategoryTile v-for="c in categories" :key="c.slug" :title="c.name" :image="c.image" :to="`/koleksiyon/${c.slug}`" />
      <CategoryTile title="TÜM ÜRÜNLER" image="/img/categories/tum-urunler.svg" to="/koleksiyon/tum-urunler" />
    </div>
  </section>
</template>

<style scoped>
.cs { display: flex; flex-direction: column; gap: 16px; }
.cs__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--gap); }
@media (min-width: 768px) { .cs__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .cs__grid { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
</style>
