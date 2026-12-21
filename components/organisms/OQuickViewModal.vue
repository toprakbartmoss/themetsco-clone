<script setup lang="ts">
import type { Product, Size } from '~/types'

const ui = useUiStore()
const { get } = useApi()
const { add } = useCart()

const product = ref<Product | null>(null)
const loading = ref(false)
const failed = ref(false)
const size = ref<Size | null>(null)
const sizeError = ref(false)

const open = computed({
  get: () => ui.activeModal === 'quick-view',
  set: (v: boolean) => (v ? ui.openModal('quick-view') : ui.closeModal()),
})

watch(() => [open.value, ui.quickViewSlug] as const, async ([isOpen, slug]) => {
  if (!isOpen || !slug) return
  if (product.value?.slug === slug) return
  loading.value = true
  failed.value = false
  size.value = null
  try {
    product.value = (await get<Product>(`/products/${slug}`)).data
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
})

const outOfStock = computed<Size[]>(() =>
  product.value ? product.value.sizes.filter(s => !product.value!.variants.some(v => v.size === s && v.stock > 0)) : [],
)

function addToCart() {
  if (!product.value) return
  if (!size.value) {
    sizeError.value = true
    return
  }
  sizeError.value = false
  add(product.value, size.value)
}
</script>

<template>
  <ModalShell v-model="open" title="HIZLI ÖNİZLEME" size="lg">
    <div v-if="loading" class="qv__loading"><BaseSpinner /></div>
    <EmptyState v-else-if="failed" icon="alert" title="Ürün yüklenemedi" />
    <div v-else-if="product" class="qv">
      <BaseImage v-if="product.images[0]" :src="product.images[0].src" :alt="product.images[0].alt" ratio="4/5" />
      <div class="qv__info">
        <h2 class="qv__name">{{ product.name }}</h2>
        <RatingStars :value="product.rating" show-value />
        <ProductPrice :price="product.price" :old-price="product.oldPrice" show-vat show-discount size="lg" />
        <SizeSelector v-model="size" :sizes="product.sizes" :disabled-sizes="outOfStock" />
        <p v-if="sizeError" class="qv__error" role="alert">Lütfen beden seçin.</p>
        <BaseButton block @click="addToCart">SEPETE EKLE <template #icon><BaseIcon name="cart" :size="18" /></template></BaseButton>
        <BaseButton variant="secondary" block :to="`/urun/${product.slug}`" @click="ui.closeModal()">ÜRÜN DETAYINA GİT</BaseButton>
      </div>
    </div>
  </ModalShell>
</template>

<style scoped>
.qv { display: grid; gap: 20px; }
.qv__loading { display: grid; place-items: center; min-height: 240px; }
.qv__info { display: flex; flex-direction: column; gap: 14px; }
.qv__name { font-size: var(--fs-xl); text-transform: uppercase; }
.qv__error { color: var(--c-danger); font-size: var(--fs-sm); }
@media (min-width: 768px) { .qv { grid-template-columns: 1fr 1fr; } }
</style>
