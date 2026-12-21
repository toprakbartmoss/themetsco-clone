<script setup lang="ts">
import type { Product, Size } from '~/types'

const props = defineProps<{ product: Product }>()

const { add } = useCart()
const ui = useUiStore()
const router = useRouter()

const size = ref<Size | null>(null)
const color = ref<string | null>(props.product.colors[0]?.name ?? null)
const quantity = ref(1)
const sizeError = ref(false)

/** seçili renkte stoğu olmayan bedenler */
const outOfStock = computed<Size[]>(() =>
  props.product.sizes.filter(s => !props.product.variants.some(v => v.size === s && v.color === color.value && v.stock > 0)),
)
const stock = computed(() =>
  props.product.variants.find(v => v.size === size.value && v.color === color.value)?.stock ?? null,
)

watch(color, () => {
  if (size.value && outOfStock.value.includes(size.value)) size.value = null
})

function ensureSize(): Size | null {
  sizeError.value = !size.value
  return size.value
}
function addToCart() {
  const s = ensureSize()
  if (s) add(props.product, s, quantity.value, color.value ?? undefined)
}
function buyNow() {
  const s = ensureSize()
  if (!s) return
  add(props.product, s, quantity.value, color.value ?? undefined)
  ui.closeDrawer()
  router.push('/sepet')
}
</script>

<template>
  <div class="bb">
    <div class="bb__tags">
      <BaseBadge v-if="discountPercent(product.price, product.oldPrice)" variant="discount">-{{ discountPercent(product.price, product.oldPrice) }}%</BaseBadge>
      <BaseBadge v-if="product.isNew" variant="new">YENİ</BaseBadge>
      <BaseTag v-for="t in product.tags" :key="t">{{ t }}</BaseTag>
    </div>

    <!-- ad + fiyat kutusu (hedef: .product-detail-title-box) -->
    <div class="bb__box panel">
      <p class="bb__name">{{ product.name }}</p>
      <div class="bb__price-row">
        <ProductPrice :price="product.price" :old-price="product.oldPrice" size="lg" />
        <span class="bb__vat">KDV DAHİL</span>
      </div>
      <a href="#yorumlar" class="bb__rating"><RatingStars :value="product.rating" /> {{ product.rating.toFixed(1) }} ({{ product.reviewCount }} değerlendirme)</a>
    </div>

    <!-- beden / renk / aksiyonlar tek panelde (hedef: .product-detail-purchase) -->
    <div class="bb__box bb__purchase panel">
      <div class="bb__size-head">
        <SizeSelector v-model="size" :sizes="product.sizes" :disabled-sizes="outOfStock" />
        <QuantitySelector v-model="quantity" class="bb__qty" :min="1" :max="Math.min(10, stock ?? 10)" />
      </div>
      <p v-if="sizeError" class="bb__error" role="alert">Lütfen beden seçin.</p>
      <p v-else-if="stock !== null && stock <= 5" class="bb__stock">Son {{ stock }} ürün!</p>

      <ColorSelector v-model="color" :colors="product.colors" label="RENK" />

      <BaseButton variant="outline" block size="sm" @click="ui.openSizeChart(product.type)">BEDEN TABLOSU</BaseButton>

      <div class="bb__actions">
        <BaseButton size="lg" icon-end @click="addToCart">
          SEPETE EKLE <template #icon><BaseIcon name="arrow-right" :size="18" /></template>
        </BaseButton>
        <BaseButton size="lg" variant="secondary" @click="buyNow">HEMEN SATIN AL</BaseButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bb { display: flex; flex-direction: column; gap: var(--gap); }
.bb__tags { display: flex; flex-wrap: wrap; gap: 6px; }
.bb__box { display: flex; flex-direction: column; gap: 8px; padding: 12px; }
.bb__name { font-size: 1.25rem; font-weight: 500; text-transform: uppercase; line-height: 1.25; }
.bb__price-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; }
.bb__vat { font-size: var(--fs-xs); color: var(--c-text-muted); letter-spacing: var(--ls-caps); }
.bb__rating { display: inline-flex; align-items: center; gap: 6px; font-size: var(--fs-xs); color: var(--c-text-muted); }
.bb__rating:hover { color: var(--c-text); }
.bb__purchase { gap: 12px; }
.bb__size-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 12px; }
.bb__size-head > :first-child { flex: 1; }
.bb__error { color: var(--c-danger); font-size: var(--fs-sm); }
.bb__stock { color: var(--c-accent); font-size: var(--fs-sm); font-weight: 600; }
.bb__actions { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
@media (min-width: 1200px) {
  .bb__name { font-size: 1.4375rem; }
}
</style>
