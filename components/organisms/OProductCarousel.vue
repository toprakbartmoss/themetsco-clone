<script setup lang="ts">
import type { ProductSummary } from '~/types'

/** Başlıklı yatay ürün şeridi (YENİ GELENLER, BUNLAR DA İLGİNİZİ ÇEKEBİLİR, KEŞFET) */
withDefaults(defineProps<{
  title: string
  products: ProductSummary[]
  linkTo?: string
  loading?: boolean
}>(), { linkTo: undefined, loading: false })

const track = ref<HTMLElement | null>(null)

function scroll(dir: 1 | -1) {
  const el = track.value
  if (!el) return
  el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
}
</script>

<template>
  <section class="carousel">
    <SectionHeader :title="title" :link-to="linkTo" show-arrows @prev="scroll(-1)" @next="scroll(1)" />
    <div ref="track" class="carousel__track">
      <template v-if="loading">
        <div v-for="i in 4" :key="i" class="carousel__item">
          <BaseSkeleton height="360px" />
        </div>
      </template>
      <div v-for="p in products" v-else :key="p.id" class="carousel__item">
        <OProductCard :product="p" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.carousel { display: flex; flex-direction: column; gap: 16px; }
.carousel__track {
  display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - var(--gap)) / 2);
  gap: var(--gap); overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
}
.carousel__track::-webkit-scrollbar { display: none; }
.carousel__item { scroll-snap-align: start; }
@media (min-width: 768px) { .carousel__track { grid-auto-columns: calc((100% - 2 * var(--gap)) / 3); } }
@media (min-width: 1200px) { .carousel__track { grid-auto-columns: calc((100% - 3 * var(--gap)) / 4); } }
</style>
