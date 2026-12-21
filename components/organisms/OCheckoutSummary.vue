<script setup lang="ts">
/** Sepet ve ödeme adımlarında sipariş özeti; kargo seçildiyse onun ücretiyle hesaplar */
withDefaults(defineProps<{ showItems?: boolean; showCoupon?: boolean }>(), { showItems: true, showCoupon: false })

const cart = useCartStore()
const checkout = useCheckoutStore()

const shippingCost = computed(() => calcShipping(cart.subtotal - cart.discount, checkout.shippingOption ?? undefined))
const total = computed(() => cart.subtotal - cart.discount + shippingCost.value)

const couponCode = ref('')
const couponError = ref('')
const applying = ref(false)

async function apply() {
  if (!couponCode.value.trim()) return
  applying.value = true
  couponError.value = (await cart.applyCoupon(couponCode.value)) ?? ''
  applying.value = false
  if (!couponError.value) couponCode.value = ''
}
</script>

<template>
  <section class="sum panel" aria-label="Sipariş özeti">
    <h2 class="sum__title"><SectionMarker /> SİPARİŞ ÖZETİ</h2>

    <ul v-if="showItems" class="sum__items">
      <li v-for="i in cart.items" :key="i.key" class="sum__item">
        <BaseImage :src="i.image" :alt="i.name" ratio="4/5" class="sum__thumb" />
        <div class="sum__item-info">
          <span class="sum__item-name">{{ i.name }}</span>
          <span class="sum__item-meta">{{ i.size }} · {{ i.color }} · {{ i.quantity }} adet</span>
        </div>
        <PriceText :amount="i.price * i.quantity" />
      </li>
    </ul>

    <div v-if="showCoupon" class="sum__coupon">
      <div v-if="cart.coupon" class="sum__coupon-applied">
        <span><BaseIcon name="check" :size="16" /> {{ cart.coupon.code }}</span>
        <button type="button" @click="cart.removeCoupon()">Kaldır</button>
      </div>
      <form v-else class="sum__coupon-form" @submit.prevent="apply">
        <BaseInput v-model="couponCode" placeholder="Kupon kodu" aria-label="Kupon kodu" :invalid="!!couponError" />
        <BaseButton type="submit" variant="secondary" :loading="applying">UYGULA</BaseButton>
      </form>
      <p v-if="couponError" class="sum__error" role="alert">{{ couponError }}</p>
    </div>

    <dl class="sum__rows">
      <div><dt>Ara toplam</dt><dd>{{ formatPrice(cart.subtotal) }}</dd></div>
      <div v-if="cart.discount"><dt>Kupon indirimi</dt><dd class="sum__discount">-{{ formatPrice(cart.discount) }}</dd></div>
      <div><dt>Kargo</dt><dd>{{ shippingCost === 0 ? 'Ücretsiz' : formatPrice(shippingCost) }}</dd></div>
      <div class="sum__total"><dt>TOPLAM</dt><dd>{{ formatPrice(total) }}</dd></div>
    </dl>
    <p class="sum__vat">Fiyatlara KDV dahildir.</p>
    <slot name="action" />
  </section>
</template>

<style scoped>
.sum { display: flex; flex-direction: column; gap: 16px; padding: 18px; }
.sum__title { display: flex; align-items: center; gap: 10px; font-size: var(--fs-md); letter-spacing: var(--ls-caps); }
.sum__items { display: flex; flex-direction: column; gap: 10px; max-height: 280px; overflow-y: auto; }
.sum__item { display: flex; align-items: center; gap: 10px; font-size: var(--fs-sm); }
.sum__thumb { width: 48px; flex-shrink: 0; }
.sum__item-info { display: flex; flex-direction: column; flex: 1; min-width: 0; }
.sum__item-name { font-weight: 600; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sum__item-meta { color: var(--c-text-muted); font-size: var(--fs-xs); }
.sum__coupon-form { display: flex; gap: 8px; }
.sum__coupon-form > :first-child { flex: 1; }
.sum__coupon-applied { display: flex; justify-content: space-between; padding: 10px 12px; border: 1px dashed var(--c-accent); color: var(--c-accent); font-weight: 600; font-size: var(--fs-sm); }
.sum__coupon-applied span { display: inline-flex; align-items: center; gap: 6px; }
.sum__coupon-applied button { background: none; border: 0; color: var(--c-text-muted); text-decoration: underline; }
.sum__error { margin-top: 6px; color: var(--c-danger); font-size: var(--fs-xs); }
.sum__rows { display: flex; flex-direction: column; gap: 8px; margin: 0; font-size: var(--fs-sm); }
.sum__rows div { display: flex; justify-content: space-between; }
.sum__rows dt { color: var(--c-text-muted); }
.sum__rows dd { margin: 0; font-weight: 600; }
.sum__discount { color: var(--c-accent); }
.sum__total { padding-top: 12px; border-top: 1px solid var(--c-border); font-size: var(--fs-lg); }
.sum__total dt { color: var(--c-text); font-weight: 700; }
.sum__total dd { color: var(--c-accent); font-weight: 700; }
.sum__vat { font-size: var(--fs-xs); color: var(--c-text-dim); margin-top: -8px; }
</style>
