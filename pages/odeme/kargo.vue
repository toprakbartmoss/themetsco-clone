<script setup lang="ts">
import type { ShippingOption } from '~/types'

const checkout = useCheckoutStore()
const cart = useCartStore()
const { get } = useApi()

const { data: options, status, refresh } = useAsyncData(
  'shipping-options',
  async () => (await get<ShippingOption[]>('/shipping-options')).data,
)

watchEffect(() => {
  const first = options.value?.[0]
  if (!checkout.shippingOption && first) checkout.setShipping(first)
})

const priceFor = (o: ShippingOption) => calcShipping(cart.subtotal - cart.discount, o)
</script>

<template>
  <section class="step">
    <h1 class="step__title"><SectionMarker /> KARGO SEÇİMİ</h1>

    <div v-if="checkout.address" class="step__addr panel">
      <BaseIcon name="map-pin" :size="18" />
      <div>
        <strong>{{ checkout.address.title }}</strong> — {{ checkout.address.fullName }}<br>
        <span>{{ checkout.address.line }}, {{ checkout.address.district }} / {{ checkout.address.city }}</span>
      </div>
      <NuxtLink to="/odeme/adres" class="step__change">Değiştir</NuxtLink>
    </div>

    <BaseSpinner v-if="status === 'pending'" />
    <EmptyState v-else-if="status === 'error'" icon="alert" title="Kargo seçenekleri yüklenemedi">
      <BaseButton variant="secondary" @click="refresh()">TEKRAR DENE</BaseButton>
    </EmptyState>
    <div v-else class="step__options" role="radiogroup" aria-label="Kargo seçeneği">
      <label v-for="o in options" :key="o.id" class="opt" :class="{ 'is-on': checkout.shippingOption?.id === o.id }">
        <input type="radio" name="shipping" class="sr-only" :checked="checkout.shippingOption?.id === o.id" @change="checkout.setShipping(o)">
        <span class="opt__radio" aria-hidden="true" />
        <span class="opt__body">
          <span class="opt__label">{{ o.label }} · {{ o.carrier }}</span>
          <span class="opt__desc">{{ o.description }} · Tahmini {{ o.etaDays[0] }}–{{ o.etaDays[1] }} iş günü</span>
        </span>
        <span class="opt__price">{{ priceFor(o) === 0 ? 'Ücretsiz' : formatPrice(priceFor(o)) }}</span>
      </label>
    </div>

    <div class="step__nav">
      <BaseButton variant="secondary" to="/odeme/adres">GERİ</BaseButton>
      <BaseButton :disabled="!checkout.shippingOption" to="/odeme/odeme">ÖDEMEYE GEÇ</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.step { display: flex; flex-direction: column; gap: 16px; }
.step__title { display: flex; align-items: center; gap: 10px; font-size: var(--fs-lg); letter-spacing: var(--ls-caps); }
.step__addr { display: flex; align-items: flex-start; gap: 10px; padding: 14px; font-size: var(--fs-sm); }
.step__addr span { color: var(--c-text-muted); }
.step__change { margin-left: auto; color: var(--c-accent); text-decoration: underline; white-space: nowrap; }
.step__options { display: flex; flex-direction: column; gap: 8px; }
.opt { display: flex; align-items: center; gap: 14px; padding: 16px; background: var(--c-surface-1); border: 1px solid var(--c-border); cursor: pointer; }
.opt.is-on { border-color: var(--c-accent); }
.opt:focus-within { outline: 2px solid var(--c-accent); outline-offset: 2px; }
.opt__radio { width: 18px; height: 18px; border: 2px solid var(--c-border-strong); flex-shrink: 0; }
.opt.is-on .opt__radio { border-color: var(--c-accent); background: var(--c-accent); box-shadow: inset 0 0 0 3px var(--c-surface-1); }
.opt__body { display: flex; flex-direction: column; gap: 2px; flex: 1; }
.opt__label { font-weight: 700; text-transform: uppercase; font-size: var(--fs-sm); }
.opt__desc { font-size: var(--fs-xs); color: var(--c-text-muted); }
.opt__price { font-weight: 700; color: var(--c-accent); }
.step__nav { display: flex; justify-content: space-between; gap: 10px; padding-top: 8px; border-top: 1px solid var(--c-border); }
</style>
