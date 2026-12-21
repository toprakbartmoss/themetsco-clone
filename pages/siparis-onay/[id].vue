<script setup lang="ts">
import type { Order } from '~/types'

definePageMeta({ middleware: 'auth' })
useHead({ title: 'Siparişin alındı', meta: [{ name: 'robots', content: 'noindex' }] })

const route = useRoute()
const orders = useOrdersStore()
const order = ref<Order | null>(null)
const loading = ref(true)

onMounted(async () => {
  try {
    order.value = await orders.getById(String(route.params.id))
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="ok container">
    <div v-if="loading" class="ok__center"><BaseSpinner /></div>

    <EmptyState v-else-if="!order" icon="alert" title="Sipariş bulunamadı" description="Sipariş numarası hatalı olabilir.">
      <BaseButton to="/hesabim/siparislerim">SİPARİŞLERİME GİT</BaseButton>
    </EmptyState>

    <template v-else>
      <section class="ok__hero panel">
        <span class="ok__check" aria-hidden="true"><BaseIcon name="check" :size="34" /></span>
        <h1 class="ok__title">SİPARİŞİN ALINDI!</h1>
        <p class="ok__text">Teşekkürler {{ order.address.fullName }}. Ürünlerin şimdi senin için üretime giriyor; 5–7 iş günü içinde kargoya verilecek.</p>
        <p class="ok__no">Sipariş no: <strong>{{ order.id }}</strong></p>
      </section>

      <div class="ok__grid">
        <section class="ok__box panel">
          <h2 class="ok__h2"><SectionMarker /> ÜRÜNLER</h2>
          <ul class="ok__items">
            <li v-for="i in order.items" :key="i.key">
              <BaseImage :src="i.image" :alt="i.name" ratio="4/5" class="ok__thumb" />
              <span class="ok__name">{{ i.name }}<small>{{ i.size }} · {{ i.color }} · {{ i.quantity }} adet</small></span>
              <PriceText :amount="i.price * i.quantity" />
            </li>
          </ul>
        </section>
        <section class="ok__box panel">
          <h2 class="ok__h2"><SectionMarker /> ÖZET</h2>
          <dl class="ok__rows">
            <div><dt>Teslimat</dt><dd>{{ order.address.district }} / {{ order.address.city }}</dd></div>
            <div><dt>Kargo</dt><dd>{{ order.shipping.label }} ({{ order.shipping.carrier }})</dd></div>
            <div><dt>Ödeme</dt><dd>•••• {{ order.payment.cardLast4 }}{{ order.payment.installments > 1 ? ` · ${order.payment.installments} taksit` : '' }}</dd></div>
            <div v-if="order.discount"><dt>İndirim</dt><dd>-{{ formatPrice(order.discount) }}</dd></div>
            <div class="ok__total"><dt>TOPLAM</dt><dd>{{ formatPrice(order.total) }}</dd></div>
          </dl>
        </section>
      </div>

      <div class="ok__actions">
        <BaseButton :to="`/hesabim/siparislerim/${order.id}`" variant="secondary">SİPARİŞ DETAYI</BaseButton>
        <BaseButton to="/">ALIŞVERİŞE DEVAM ET</BaseButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.ok { display: flex; flex-direction: column; gap: 16px; max-width: 960px; }
.ok__center { display: grid; place-items: center; min-height: 40vh; }
.ok__hero { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 32px 20px; text-align: center; }
.ok__check { display: grid; place-items: center; width: 64px; height: 64px; background: var(--c-accent); color: var(--c-on-accent); }
.ok__title { font-size: var(--fs-2xl); letter-spacing: var(--ls-caps); }
.ok__text { max-width: 520px; color: var(--c-text-muted); }
.ok__no { font-size: var(--fs-sm); }
.ok__no strong { color: var(--c-accent); }
.ok__grid { display: grid; gap: 16px; }
.ok__box { display: flex; flex-direction: column; gap: 12px; padding: 18px; }
.ok__h2 { display: flex; align-items: center; gap: 10px; font-size: var(--fs-md); letter-spacing: var(--ls-caps); }
.ok__items { display: flex; flex-direction: column; gap: 10px; }
.ok__items li { display: flex; align-items: center; gap: 10px; font-size: var(--fs-sm); }
.ok__thumb { width: 48px; flex-shrink: 0; }
.ok__name { display: flex; flex-direction: column; flex: 1; font-weight: 600; text-transform: uppercase; }
.ok__name small { font-weight: 400; color: var(--c-text-muted); text-transform: none; }
.ok__rows { display: flex; flex-direction: column; gap: 8px; margin: 0; font-size: var(--fs-sm); }
.ok__rows div { display: flex; justify-content: space-between; gap: 10px; }
.ok__rows dt { color: var(--c-text-muted); }
.ok__rows dd { margin: 0; text-align: right; }
.ok__total { padding-top: 10px; border-top: 1px solid var(--c-border); font-weight: 700; font-size: var(--fs-lg); }
.ok__total dd { color: var(--c-accent); }
.ok__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
@media (min-width: 768px) { .ok__grid { grid-template-columns: 1.4fr 1fr; } }
</style>
