<script setup lang="ts">
import type { ProductSummary } from '~/types'

const props = defineProps<{ product: ProductSummary }>()

const { isFavorite, toggle } = useFavorites()
const { add } = useCart()
const ui = useUiStore()

const discount = computed(() => discountPercent(props.product.price, props.product.oldPrice))
const to = computed(() => `/urun/${props.product.slug}`)
const image = computed(() => props.product.images[0])
const hoverImage = computed(() => props.product.images[1])

/** Karttaki sepet butonu: ilk stoktaki beden (hedef sitedeki hızlı ekleme gibi) */
function quickAdd() {
  const size = props.product.sizes.includes('L') ? 'L' : props.product.sizes[0]
  if (size) add(props.product, size)
}
</script>

<template>
  <article class="card">
    <div class="card__media">
      <NuxtLink :to="to" class="card__img" :aria-label="product.name">
        <BaseImage v-if="image" :src="image.src" :alt="image.alt" ratio="4/5" />
        <BaseImage v-if="hoverImage" class="card__img-hover" :src="hoverImage.src" :alt="hoverImage.alt" ratio="4/5" />
      </NuxtLink>

      <ProductBadges class="card__badges" :is-new="product.isNew" :discount-percent="discount" />

      <ClientOnly>
        <button
          class="card__fav"
          type="button"
          :aria-pressed="isFavorite(product.id)"
          :aria-label="isFavorite(product.id) ? 'İstek listesinden çıkar' : 'İstek listesine ekle'"
          @click="toggle(product.id)"
        >
          <BaseIcon :name="isFavorite(product.id) ? 'heart-filled' : 'heart'" :size="18" />
        </button>
      </ClientOnly>

      <button class="card__quick" type="button" aria-label="Hızlı önizleme" @click="ui.openQuickView(product.slug)">
        <BaseIcon name="eye" :size="18" />
      </button>

      <div v-if="product.tags.length" class="card__tags">
        <BaseTag v-for="tag in product.tags.slice(0, 2)" :key="tag">{{ tag }}</BaseTag>
      </div>
    </div>

    <div class="card__body">
      <NuxtLink :to="to" class="card__name">{{ product.name }}</NuxtLink>
      <div class="card__foot">
        <ProductPrice :price="product.price" :old-price="product.oldPrice" size="sm" />
        <button class="card__cart" type="button" aria-label="Sepete ekle" @click="quickAdd">
          <BaseIcon name="cart" :size="18" />
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card { display: flex; flex-direction: column; background: var(--c-surface-1); border: 1px solid var(--c-border); transition: border-color 0.15s var(--ease); }
.card:hover { border-color: var(--c-border-strong); }
.card__media { position: relative; overflow: hidden; }
.card__img { position: relative; display: block; }
.card__img-hover { position: absolute; inset: 0; opacity: 0; transition: opacity 0.25s var(--ease); }
.card:hover .card__img-hover { opacity: 1; }
.card__badges { position: absolute; top: 10px; left: 10px; }
.card__fav, .card__quick {
  position: absolute; right: 8px; display: grid; place-items: center; width: 34px; height: 34px;
  background: rgb(0 0 0 / 55%); border: 0; color: var(--c-text);
}
.card__fav { top: 8px; }
.card__fav[aria-pressed='true'], .card__fav:hover { color: var(--c-accent); }
.card__quick { top: 48px; opacity: 0; transition: opacity 0.15s var(--ease); }
.card:hover .card__quick, .card__quick:focus-visible { opacity: 1; }
.card__quick:hover { color: var(--c-accent); }
.card__tags { position: absolute; left: 8px; bottom: 8px; display: flex; gap: 4px; flex-wrap: wrap; }
.card__body { display: flex; flex-direction: column; gap: 6px; padding: 10px; flex: 1; border-top: 1px solid var(--c-border); }
.card__name {
  font-size: 0.875rem; font-weight: 700; text-transform: uppercase; line-height: 1.35;
  display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 2.6em;
}
.card__name:hover { color: var(--c-accent); }
.card__foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 8px; margin-top: auto; }
.card__cart {
  display: grid; place-items: center; width: 44px; height: 44px; flex-shrink: 0;
  background: transparent; border: 1px solid var(--c-border); color: var(--c-text);
}
.card__cart:hover { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }

@media (hover: none) {
  .card__quick { opacity: 1; }
}
</style>
