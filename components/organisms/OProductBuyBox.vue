<script setup lang="ts">
import type { Product, Size } from '~/types'

const props = defineProps<{ product: Product }>()

const { add } = useCart()
const { isFavorite, toggle } = useFavorites()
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

    <div class="bb__price panel">
      <ProductPrice :price="product.price" :old-price="product.oldPrice" show-vat size="lg" />
      <a href="#yorumlar" class="bb__rating"><RatingStars :value="product.rating" show-value /> ({{ product.reviewCount }})</a>
    </div>

    <div class="bb__row panel">
      <div class="bb__size-head">
        <SizeSelector v-model="size" :sizes="product.sizes" :disabled-sizes="outOfStock" />
        <QuantitySelector v-model="quantity" :min="1" :max="Math.min(10, stock ?? 10)" />
      </div>
      <p v-if="sizeError" class="bb__error" role="alert">Lütfen beden seçin.</p>
      <p v-else-if="stock !== null && stock <= 5" class="bb__stock">Son {{ stock }} ürün!</p>
    </div>

    <div class="bb__row panel">
      <ColorSelector v-model="color" :colors="product.colors" label="RENK" />
    </div>

    <BaseButton variant="secondary" block @click="ui.openSizeChart(product.type)">BEDEN TABLOSU</BaseButton>

    <div class="bb__actions">
      <BaseButton size="lg" @click="addToCart">
        SEPETE EKLE <template #icon><BaseIcon name="cart" :size="18" /></template>
      </BaseButton>
      <BaseButton size="lg" variant="outline" @click="buyNow">HEMEN SATIN AL</BaseButton>
      <ClientOnly>
        <BaseButton
          size="lg"
          variant="secondary"
          :label="isFavorite(product.id) ? 'İstek listesinden çıkar' : 'İstek listesine ekle'"
          @click="toggle(product.id)"
        >
          <template #icon><BaseIcon :name="isFavorite(product.id) ? 'heart-filled' : 'heart'" :size="20" /></template>
        </BaseButton>
      </ClientOnly>
    </div>

    <ul class="bb__perks">
      <li><BaseIcon name="package" :size="18" /> Siparişe özel üretim, 5–7 iş gününde kargoda</li>
      <li><BaseIcon name="truck" :size="18" /> {{ formatPrice(FREE_SHIPPING_THRESHOLD) }} üzeri ücretsiz kargo</li>
      <li><BaseIcon name="shield" :size="18" /> Kartla güvenli ödeme, taksit seçenekleri</li>
    </ul>
  </div>
</template>

<style scoped>
.bb { display: flex; flex-direction: column; gap: 10px; }
.bb__tags { display: flex; flex-wrap: wrap; gap: 6px; }
.bb__price { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 16px; }
.bb__rating { display: inline-flex; align-items: center; gap: 6px; font-size: var(--fs-sm); color: var(--c-text-muted); }
.bb__row { padding: 14px 16px; }
.bb__size-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px; }
.bb__error { margin-top: 8px; color: var(--c-danger); font-size: var(--fs-sm); }
.bb__stock { margin-top: 8px; color: var(--c-accent); font-size: var(--fs-sm); font-weight: 600; }
.bb__actions { display: grid; grid-template-columns: 1fr 1fr auto; gap: 8px; }
.bb__perks { display: flex; flex-direction: column; gap: 8px; padding: 14px 16px; border: 1px dashed var(--c-border); font-size: var(--fs-sm); color: var(--c-text-muted); }
.bb__perks li { display: flex; align-items: center; gap: 10px; }
@media (max-width: 767px) {
  .bb__actions { grid-template-columns: 1fr auto; }
  .bb__actions > :first-child { grid-column: 1 / -1; }
}
</style>
