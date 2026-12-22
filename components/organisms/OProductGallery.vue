<script setup lang="ts">
import type { ProductImage } from '~/types'

/** Solda dikey küçük resim şeridi + büyük görsel + yakınlaştırma (hedef sitedeki düzen) */
const props = defineProps<{ images: ProductImage[] }>()

const active = ref(0)
const zoomed = ref(false)
const current = computed(() => props.images[active.value] ?? props.images[0])

function step(dir: 1 | -1) {
  active.value = (active.value + dir + props.images.length) % props.images.length
}
</script>

<template>
  <div class="gal">
    <ul v-if="images.length > 1" class="gal__thumbs" aria-label="Ürün görselleri">
      <li v-for="(img, i) in images" :key="img.src">
        <button type="button" class="gal__thumb" :class="{ 'is-active': i === active }" :aria-label="`Görsel ${i + 1}`" :aria-current="i === active" @click="active = i">
          <BaseImage :src="img.src" :alt="''" ratio="4/5" />
        </button>
      </li>
    </ul>

    <div v-if="current" class="gal__main">
      <BaseImage :src="current.large ?? current.src" :alt="current.alt" ratio="3/4" :lazy="false" />
      <button type="button" class="gal__zoom" aria-label="Görseli büyüt" @click="zoomed = true"><BaseIcon name="zoom" :size="18" /></button>
      <template v-if="images.length > 1">
        <button type="button" class="gal__nav gal__nav--prev" aria-label="Önceki görsel" @click="step(-1)"><BaseIcon name="chevron-left" /></button>
        <button type="button" class="gal__nav gal__nav--next" aria-label="Sonraki görsel" @click="step(1)"><BaseIcon name="chevron-right" /></button>
      </template>
    </div>

    <ModalShell v-model="zoomed" size="lg">
      <BaseImage v-if="current" :src="current.large ?? current.src" :alt="current.alt" ratio="3/4" />
    </ModalShell>
  </div>
</template>

<style scoped>
.gal { display: flex; flex-direction: column-reverse; gap: 8px; }
.gal__thumbs { display: flex; gap: 8px; overflow-x: auto; }
.gal__thumb { width: 64px; padding: 0; background: none; border: 1px solid var(--c-border); opacity: 0.6; }
.gal__thumb.is-active, .gal__thumb:hover { border-color: var(--c-accent); opacity: 1; }
.gal__main { position: relative; flex: 1; border: 1px solid var(--c-border); background: var(--c-surface-2); }
.gal__zoom, .gal__nav {
  position: absolute; display: grid; place-items: center; width: 38px; height: 38px;
  background: var(--c-bg); border: 1px solid var(--c-border); color: var(--c-text);
}
.gal__zoom { top: 10px; right: 10px; }
.gal__nav { top: 50%; translate: 0 -50%; }
.gal__nav--prev { left: 10px; }
.gal__nav--next { right: 10px; }
.gal__zoom:hover, .gal__nav:hover { color: var(--c-accent); border-color: var(--c-accent); }
@media (min-width: 1200px) {
  .gal { flex-direction: row; align-items: flex-start; }
  .gal__thumbs { flex-direction: column; overflow: visible; }
  .gal__thumb { width: 76px; }
  .gal__nav { display: none; }
  /* görsel ekrana sığsın: genişlik, yüksekliği (100vh - başlıklar) olacak şekilde sınırlanır */
  .gal__main { flex: 0 1 auto; width: min(100%, calc((100vh - 190px) * 0.75)); margin-inline: auto; }
}
</style>
