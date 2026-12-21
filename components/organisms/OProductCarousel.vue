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
    <SectionHeader :title="title" :link-to="linkTo" />
    <div class="carousel__wrap">
      <button type="button" class="carousel__arrow carousel__arrow--prev" aria-label="Önceki ürünler" @click="scroll(-1)"><BaseIcon name="chevron-left" :size="18" /></button>
      <button type="button" class="carousel__arrow carousel__arrow--next" aria-label="Sonraki ürünler" @click="scroll(1)"><BaseIcon name="chevron-right" :size="18" /></button>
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
    </div>
  </section>
</template>

<style scoped>
.carousel { display: flex; flex-direction: column; gap: var(--gap); }
.carousel__track {
  display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - var(--gap)) / 2);
  gap: var(--gap); overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
}
.carousel__track::-webkit-scrollbar { display: none; }
.carousel__item { scroll-snap-align: start; }
.carousel__wrap { position: relative; }
/* hedef sitedeki gibi okların kartların üzerinde, iki kenarda durması */
.carousel__arrow {
  position: absolute; top: 40%; z-index: 2; display: none; place-items: center; width: 40px; height: 40px;
  background: var(--c-bg); border: 1px solid var(--c-border); color: var(--c-text);
}
.carousel__arrow:hover { color: var(--c-accent); border-color: var(--c-accent); }
.carousel__arrow--prev { left: 10px; }
.carousel__arrow--next { right: 10px; }
@media (hover: hover) and (min-width: 768px) { .carousel__arrow { display: grid; } }
@media (min-width: 768px) { .carousel__track { grid-auto-columns: calc((100% - 2 * var(--gap)) / 3); } }
@media (min-width: 1200px) { .carousel__track { grid-auto-columns: calc((100% - 3 * var(--gap)) / 4); } }
</style>
