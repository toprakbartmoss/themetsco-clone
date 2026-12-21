<script setup lang="ts">
import type { ProductSummary } from '~/types'

const cart = useCartStore()
const router = useRouter()
const { get } = useApi()
const confirmClear = ref(false)

const { data: discover, status: discoverStatus } = useAsyncData(
  'cart-discover',
  async () => (await get<ProductSummary[]>('/products/bestsellers', { limit: 8 })).data,
  { lazy: true },
)

function clearCart() {
  cart.clear()
  confirmClear.value = false
}

useHead({ title: 'Sepetim', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <div class="cart container">
    <PageTitleBar title="SEPETİM" :count="cart.count || undefined" show-back @back="router.back()">
      <template v-if="!cart.isEmpty" #actions>
        <button type="button" class="cart__icon" aria-label="Sepeti boşalt" @click="confirmClear = true"><BaseIcon name="trash" :size="18" /></button>
      </template>
    </PageTitleBar>

    <div v-if="cart.isEmpty" class="cart__empty panel">
      <EmptyState icon="cart" title="SEPETİNİZ ŞİMDİLİK BOŞ" description="Bir sonraki favorini keşfet.">
        <BaseButton to="/koleksiyon/tum-urunler">ALIŞVERİŞE DEVAM ET</BaseButton>
      </EmptyState>
    </div>

    <div v-else class="cart__grid">
      <div class="cart__main">
        <div v-if="cart.remainingForFreeShipping > 0" class="cart__ship panel">
          <BaseIcon name="truck" :size="18" />
          Ücretsiz kargo için <strong>{{ formatPrice(cart.remainingForFreeShipping) }}</strong> daha ekle.
        </div>
        <div v-else class="cart__ship panel cart__ship--ok"><BaseIcon name="check" :size="18" /> Kargo bedava!</div>

        <ul class="cart__list">
          <li v-for="item in cart.items" :key="item.key">
            <CartLine :item="item" @update:quantity="q => cart.setQuantity(item.key, q)" @remove="cart.removeItem(item.key)" />
          </li>
        </ul>
        <p class="cart__note"><BaseIcon name="package" :size="16" /> Tüm ürünler siparişe özel üretilir ve 5–7 iş gününde kargoya verilir.</p>
      </div>

      <OCheckoutSummary :show-items="false" show-coupon class="cart__summary">
        <template #action>
          <BaseButton size="lg" block icon-end to="/odeme/adres">ÖDEMEYE GEÇ <template #icon><BaseIcon name="arrow-right" :size="18" /></template></BaseButton>
        </template>
      </OCheckoutSummary>
    </div>

    <OProductCarousel title="KEŞFET" :products="discover ?? []" :loading="discoverStatus === 'pending'" />

    <ModalShell v-model="confirmClear" title="SEPETİ BOŞALT" size="sm">
      <p class="cart__confirm">Sepetindeki tüm ürünler silinecek. Emin misin?</p>
      <template #footer>
        <BaseButton variant="secondary" @click="confirmClear = false">VAZGEÇ</BaseButton>
        <BaseButton @click="clearCart">BOŞALT</BaseButton>
      </template>
    </ModalShell>
  </div>
</template>

<style scoped>
.cart { display: flex; flex-direction: column; gap: var(--gap); }
.cart__icon { display: grid; place-items: center; width: 38px; height: 38px; background: none; border: 1px solid var(--c-border); color: var(--c-text-muted); }
.cart__icon:hover { color: var(--c-danger); border-color: var(--c-danger); }
.cart__empty { padding: 32px 16px; }
.cart__grid { display: grid; gap: var(--gap); }
.cart__main { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.cart__ship { display: flex; align-items: center; gap: 8px; padding: 12px 14px; font-size: var(--fs-sm); }
.cart__ship strong, .cart__ship--ok { color: var(--c-accent); }
.cart__list { display: flex; flex-direction: column; gap: 8px; }
.cart__note { display: flex; align-items: center; gap: 8px; font-size: var(--fs-xs); color: var(--c-text-muted); }
.cart__confirm { color: var(--c-text-muted); }
@media (min-width: 1200px) {
  .cart__grid { grid-template-columns: minmax(0, 1fr) 380px; align-items: start; }
  .cart__summary { position: sticky; top: calc(var(--header-h) + 16px); }
}
</style>
