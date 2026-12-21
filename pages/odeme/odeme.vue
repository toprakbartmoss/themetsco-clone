<script setup lang="ts">
import type { OrderInput } from '~/types'

/**
 * Ödeme simülasyonu: gerçek ödeme sağlayıcısı yoktur. Kart bilgisi yalnız doğrulanır,
 * hiçbir yere gönderilmez; siparişte yalnız son 4 hane saklanır.
 */
const cart = useCartStore()
const checkout = useCheckoutStore()
const orders = useOrdersStore()
const toast = useToast()

const { values, errors, touch, validate } = useFormValidation(
  { holder: '', number: '', expiry: '', cvv: '' },
  {
    holder: [rules.required('Kart üzerindeki ismi girin.'), rules.minLength(3)],
    number: [rules.required('Kart numarasını girin.'), rules.cardNumber()],
    expiry: [rules.required('Son kullanma tarihini girin.'), rules.cardExpiry()],
    cvv: [rules.required('CVV girin.'), rules.cvv()],
  },
)
const installments = ref('1')
const agreement = ref(false)
const agreementError = ref('')
const processing = ref(false)

const shippingCost = computed(() => calcShipping(cart.subtotal - cart.discount, checkout.shippingOption))
const total = computed(() => cart.subtotal - cart.discount + shippingCost.value)
const installmentOptions = computed(() =>
  [1, 2, 3, 6].map(n => ({
    value: String(n),
    label: n === 1 ? `Tek çekim — ${formatPrice(total.value)}` : `${n} taksit × ${formatPrice(Math.ceil(total.value / n))} (peşin fiyatına)`,
  })),
)

// kart numarasını 4'lü gruplar halinde göster
watch(() => values.number, (v) => {
  const formatted = v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
  if (formatted !== v) values.number = formatted
})
watch(() => values.expiry, (v) => {
  const d = v.replace(/\D/g, '').slice(0, 4)
  const formatted = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
  if (formatted !== v) values.expiry = formatted
})

async function pay() {
  agreementError.value = agreement.value ? '' : 'Devam etmek için sözleşmeleri onaylamalısın.'
  if (!validate() || !agreement.value) {
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  if (!checkout.address || !checkout.shippingOption) return navigateTo('/odeme/adres')

  processing.value = true
  try {
    // bankaya gidiyormuş gibi kısa bekleme (simülasyon)
    await new Promise(r => setTimeout(r, 1200))
    const { id: _id, uid: _uid, isDefault: _d, ...address } = checkout.address
    const o = checkout.shippingOption
    const input: OrderInput = {
      items: cart.items.map(i => ({ ...i })),
      address,
      shipping: { id: o.id, carrier: o.carrier, label: o.label, price: o.price },
      payment: { method: 'kart', cardLast4: values.number.replace(/\D/g, '').slice(-4), installments: Number(installments.value) },
      subtotal: cart.subtotal,
      discount: cart.discount,
      shippingCost: shippingCost.value,
      total: total.value,
      couponCode: cart.coupon?.code ?? null,
    }
    const orderId = await orders.create(input)
    cart.clear()
    checkout.reset()
    await navigateTo(`/siparis-onay/${orderId}`)
  } catch {
    toast.error('Ödeme tamamlanamadı. Lütfen tekrar deneyin.')
  } finally {
    processing.value = false
  }
}
</script>

<template>
  <section class="step">
    <h1 class="step__title"><SectionMarker /> KART İLE ÖDEME</h1>
    <p class="step__info"><BaseIcon name="shield" :size="16" /> Bu bir eğitim projesidir; ödeme simüle edilir, kart bilgileri hiçbir yere gönderilmez. Test için <code>4242 4242 4242 4242</code> kullanabilirsin.</p>

    <form id="pay-form" class="pay panel" novalidate @submit.prevent="pay">
      <FormField v-slot="{ id, invalid, describedby }" label="Kart üzerindeki isim" :error="errors.holder" required>
        <BaseInput :id="id" v-model="values.holder" autocomplete="cc-name" :invalid="invalid" :aria-describedby="describedby" @blur="touch('holder')" />
      </FormField>
      <FormField v-slot="{ id, invalid, describedby }" label="Kart numarası" :error="errors.number" required>
        <BaseInput :id="id" v-model="values.number" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" :invalid="invalid" :aria-describedby="describedby" @blur="touch('number')" />
      </FormField>
      <div class="pay__row">
        <FormField v-slot="{ id, invalid, describedby }" label="Son kullanma (AA/YY)" :error="errors.expiry" required>
          <BaseInput :id="id" v-model="values.expiry" inputmode="numeric" autocomplete="cc-exp" placeholder="AA/YY" :invalid="invalid" :aria-describedby="describedby" @blur="touch('expiry')" />
        </FormField>
        <FormField v-slot="{ id, invalid, describedby }" label="CVV" :error="errors.cvv" required>
          <BaseInput :id="id" v-model="values.cvv" type="password" inputmode="numeric" maxlength="4" autocomplete="cc-csc" :invalid="invalid" :aria-describedby="describedby" @blur="touch('cvv')" />
        </FormField>
      </div>
      <FormField v-slot="{ id }" label="Taksit seçenekleri">
        <BaseSelect :id="id" v-model="installments" :options="installmentOptions" />
      </FormField>
      <BaseCheckbox v-model="agreement" :invalid="!!agreementError">
        <NuxtLink to="/bilgi/on-bilgilendirme-formu" target="_blank">Ön Bilgilendirme Formu</NuxtLink>'nu ve
        <NuxtLink to="/bilgi/mesafeli-satis-sozlesmesi" target="_blank">Mesafeli Satış Sözleşmesi</NuxtLink>'ni okudum, onaylıyorum.
      </BaseCheckbox>
      <p v-if="agreementError" class="step__error" role="alert">{{ agreementError }}</p>
    </form>

    <div class="step__nav">
      <BaseButton variant="secondary" to="/odeme/kargo" :disabled="processing">GERİ</BaseButton>
      <BaseButton type="submit" form="pay-form" size="lg" :loading="processing">{{ formatPrice(total) }} ÖDE</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.step { display: flex; flex-direction: column; gap: 16px; }
.step__title { display: flex; align-items: center; gap: 10px; font-size: var(--fs-lg); letter-spacing: var(--ls-caps); }
.step__info { display: flex; align-items: flex-start; gap: 8px; padding: 12px 14px; border: 1px dashed var(--c-border-strong); font-size: var(--fs-xs); color: var(--c-text-muted); }
.step__info code { color: var(--c-accent); }
.pay { display: flex; flex-direction: column; gap: 14px; padding: 18px; }
.pay__row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.pay :deep(a) { color: var(--c-accent); text-decoration: underline; }
.step__error { color: var(--c-danger); font-size: var(--fs-sm); }
.step__nav { display: flex; justify-content: space-between; gap: 10px; padding-top: 8px; border-top: 1px solid var(--c-border); }
</style>
