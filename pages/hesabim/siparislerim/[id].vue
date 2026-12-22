<script setup lang="ts">
import type { Order } from '~/types'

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

const shortId = computed(() => id.value.slice(0, 8).toUpperCase())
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

    <OOrderDetail v-else :order="order" />
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; gap: var(--gap); }
.page__body { display: flex; flex-direction: column; gap: var(--gap); }
</style>
