<script setup lang="ts">
import type { Order, OrderStatus } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'Sipariş Detayı', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const route = useRoute()
const auth = useAuthStore()
const orders = useOrdersStore()

const id = computed(() => String(route.params.id))
const state = ref<'loading' | 'ready' | 'notfound' | 'error'>('loading')
const order = ref<Order | null>(null)

async function load() {
  state.value = 'loading'
  try {
    const found = await orders.getById(id.value)
    // başkasının siparişi "bulunamadı" gibi davranır
    if (found && found.uid === auth.user?.uid) {
      order.value = found
      state.value = 'ready'
    } else {
      order.value = null
      state.value = 'notfound'
    }
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : ''
    state.value = code === 'permission-denied' ? 'notfound' : 'error'
  }
}
onMounted(load)

const STEPS: { status: OrderStatus; label: string }[] = [
  { status: 'alindi', label: 'Sipariş alındı' },
  { status: 'uretimde', label: 'Üretimde' },
  { status: 'kargoda', label: 'Kargoda' },
  { status: 'teslim-edildi', label: 'Teslim edildi' },
]
const currentStep = computed(() => STEPS.findIndex(s => s.status === order.value?.status))
const shortId = computed(() => id.value.slice(0, 8).toUpperCase())
const dateText = computed(() => (order.value ? formatDate(order.value.createdAt) : ''))
</script>

<template>
  <div class="page">
    <PageTitleBar :title="`SİPARİŞ #${shortId}`" back-to="/hesabim/siparislerim" />

    <div v-if="state === 'loading'" class="page__body" aria-busy="true" aria-label="Sipariş yükleniyor">
      <BaseSkeleton height="90px" />
      <BaseSkeleton height="160px" />
    </div>

    <EmptyState v-else-if="state === 'error'" icon="alert" title="Sipariş yüklenemedi" description="Bağlantı sorunu olabilir.">
      <BaseButton variant="secondary" @click="load">TEKRAR DENE</BaseButton>
    </EmptyState>

    <EmptyState v-else-if="state === 'notfound' || !order" icon="package" title="Sipariş bulunamadı" description="Bu sipariş mevcut değil ya da hesabına ait değil.">
      <BaseButton to="/hesabim/siparislerim">SİPARİŞLERİME DÖN</BaseButton>
    </EmptyState>

    <div v-else class="page__body">
      <section class="box panel" aria-label="Sipariş durumu">
        <p class="box__meta">Sipariş tarihi: {{ dateText }}</p>
        <p v-if="order.status === 'iptal'" class="cancelled">Bu sipariş iptal edildi.</p>
        <ol v-else class="steps">
          <li
            v-for="(s, i) in STEPS"
            :key="s.status"
            class="step"
            :class="{ 'is-done': i < currentStep, 'is-current': i === currentStep }"
            :aria-current="i === currentStep ? 'step' : undefined"
          >
            <span class="step__dot" aria-hidden="true" />
            <span class="step__label">{{ s.label }}</span>
          </li>
        </ol>
      </section>

      <section class="box panel" aria-labelledby="o-items">
        <h2 id="o-items" class="box__title">ÜRÜNLER</h2>
        <ul class="items">
          <li v-for="it in order.items" :key="it.key" class="item">
            <NuxtLink :to="`/urun/${it.slug}`" class="item__img"><BaseImage :src="it.image" :alt="it.name" ratio="4/5" /></NuxtLink>
            <div class="item__body">
              <NuxtLink :to="`/urun/${it.slug}`" class="item__name">{{ it.name }}</NuxtLink>
              <p class="item__meta">Beden: {{ it.size }} · Renk: {{ it.color }} · Adet: {{ it.quantity }}</p>
            </div>
            <PriceText :amount="it.price * it.quantity" />
          </li>
        </ul>
      </section>

      <div class="cols">
        <section class="box panel" aria-labelledby="o-addr">
          <h2 id="o-addr" class="box__title">TESLİMAT ADRESİ</h2>
          <p class="text text--strong">{{ order.address.title }}</p>
          <p class="text">{{ order.address.fullName }} · {{ order.address.phone }}</p>
          <p class="text text--muted">{{ order.address.line }}, {{ order.address.district }} / {{ order.address.city }} {{ order.address.postalCode }}</p>
        </section>

        <section class="box panel" aria-labelledby="o-ship">
          <h2 id="o-ship" class="box__title">KARGO</h2>
          <p class="text text--strong">{{ order.shipping.carrier }}</p>
          <p class="text text--muted">{{ order.shipping.label }}</p>
        </section>

        <section class="box panel" aria-labelledby="o-pay">
          <h2 id="o-pay" class="box__title">ÖDEME</h2>
          <p class="text text--strong">•••• {{ order.payment.cardLast4 }}</p>
          <p class="text text--muted">{{ order.payment.installments > 1 ? `${order.payment.installments} taksit` : 'Tek çekim' }}</p>
        </section>
      </div>

      <section class="box panel" aria-labelledby="o-total">
        <h2 id="o-total" class="box__title">ÖZET</h2>
        <dl class="totals">
          <div><dt>Ara toplam</dt><dd>{{ formatPrice(order.subtotal) }}</dd></div>
          <div v-if="order.discount > 0"><dt>İndirim<template v-if="order.couponCode"> ({{ order.couponCode }})</template></dt><dd>−{{ formatPrice(order.discount) }}</dd></div>
          <div><dt>Kargo</dt><dd>{{ order.shippingCost > 0 ? formatPrice(order.shippingCost) : 'Ücretsiz' }}</dd></div>
          <div class="totals__sum"><dt>Toplam</dt><dd>{{ formatPrice(order.total) }}</dd></div>
        </dl>
      </section>
    </div>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }
.page__body { display: flex; flex-direction: column; gap: 16px; }
.box { display: flex; flex-direction: column; gap: 10px; padding: 18px; }
.box__title { font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.box__meta { font-size: var(--fs-xs); color: var(--c-text-muted); }
.cancelled { padding: 10px 12px; border: 1px solid var(--c-danger); color: var(--c-danger); font-size: var(--fs-sm); }
.text { font-size: var(--fs-sm); line-height: 1.5; }
.text--strong { font-weight: 700; }
.text--muted { color: var(--c-text-muted); }

.steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; }
.step { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; color: var(--c-text-dim); }
.step::before { content: ''; position: absolute; top: 7px; left: -50%; width: 100%; height: 2px; background: var(--c-border-strong); }
.step:first-child::before { display: none; }
.step__dot { position: relative; width: 16px; height: 16px; background: var(--c-surface-2); border: 2px solid var(--c-border-strong); }
.step__label { font-size: var(--fs-xs); font-weight: 600; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.step.is-done { color: var(--c-text-muted); }
.step.is-done::before, .step.is-current::before { background: var(--c-accent); }
.step.is-done .step__dot { background: var(--c-accent); border-color: var(--c-accent); }
.step.is-current { color: var(--c-accent); }
.step.is-current .step__dot { background: var(--c-accent); border-color: var(--c-accent); box-shadow: 0 0 0 4px var(--c-glow); }

.items { display: flex; flex-direction: column; gap: 12px; }
.item { display: grid; grid-template-columns: 64px 1fr auto; align-items: center; gap: 12px; }
.item__name { font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.item__name:hover { color: var(--c-accent); }
.item__meta { margin-top: 4px; font-size: var(--fs-xs); color: var(--c-text-muted); }

.cols { display: grid; gap: 16px; }
.totals { display: flex; flex-direction: column; gap: 8px; font-size: var(--fs-sm); }
.totals div { display: flex; justify-content: space-between; gap: 12px; }
.totals dt { color: var(--c-text-muted); }
.totals__sum { padding-top: 10px; border-top: 1px solid var(--c-border); font-weight: 700; font-size: var(--fs-md); }
.totals__sum dt { color: var(--c-text); }
.totals__sum dd { color: var(--c-accent); }
@media (min-width: 768px) { .cols { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
