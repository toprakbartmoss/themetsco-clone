<script setup lang="ts">
import type { OrderStatus } from '~/types'

definePageMeta({ layout: 'account', middleware: 'admin' })
useHead({ title: 'Yönetim · Siparişler', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const admin = useAdminStore()
const toast = useToast()
const failed = ref(false)
const filter = ref<OrderStatus | 'tumu'>('tumu')
const term = ref('')
const savingId = ref<string | null>(null)

async function load() {
  failed.value = false
  try {
    await admin.fetchOrders()
  } catch {
    failed.value = true
  }
}
onMounted(load)

const active = computed(() => admin.orders.filter(o => o.status !== 'iptal'))
const stats = computed(() => [
  { label: 'TOPLAM SİPARİŞ', value: String(admin.orders.length) },
  { label: 'CİRO (İPTAL HARİÇ)', value: formatPrice(active.value.reduce((s, o) => s + o.total, 0)) },
  { label: 'BEKLEYEN', value: String(admin.orders.filter(o => o.status === 'alindi' || o.status === 'uretimde').length) },
  { label: 'KARGODA', value: String(admin.orders.filter(o => o.status === 'kargoda').length) },
])
const counts = computed(() => {
  const c: Partial<Record<OrderStatus, number>> = {}
  for (const o of admin.orders) c[o.status] = (c[o.status] ?? 0) + 1
  return c
})

const visible = computed(() => {
  const q = term.value.trim().toLocaleLowerCase('tr')
  return admin.orders.filter((o) => {
    if (filter.value !== 'tumu' && o.status !== filter.value) return false
    if (!q) return true
    return [o.id, o.address.fullName, o.address.phone, o.address.city].some(v => v.toLocaleLowerCase('tr').includes(q))
  })
})

async function changeStatus(id: string, status: OrderStatus) {
  savingId.value = id
  try {
    await admin.updateStatus(id, status)
    toast.success(`Sipariş durumu: ${ORDER_STATUS_LABEL[status]}`)
  } catch {
    toast.error('Durum güncellenemedi.')
  } finally {
    savingId.value = null
  }
}
</script>

<template>
  <div class="adm">
    <PageTitleBar title="YÖNETİM · SİPARİŞLER" :count="admin.orders.length || undefined">
      <template #actions>
        <button type="button" class="adm__icon" aria-label="Listeyi yenile" :disabled="admin.loading" @click="load">
          <BaseIcon name="refresh" :size="18" />
        </button>
      </template>
    </PageTitleBar>

    <div class="adm__stats">
      <div v-for="s in stats" :key="s.label" class="adm__stat panel">
        <span class="adm__stat-label">{{ s.label }}</span>
        <strong class="adm__stat-value">{{ s.value }}</strong>
      </div>
    </div>

    <div class="adm__tools">
      <div class="adm__chips" role="group" aria-label="Duruma göre filtrele">
        <button type="button" class="adm__chip" :class="{ 'is-on': filter === 'tumu' }" @click="filter = 'tumu'">TÜMÜ ({{ admin.orders.length }})</button>
        <button
          v-for="s in ORDER_STATUSES"
          :key="s"
          type="button"
          class="adm__chip"
          :class="{ 'is-on': filter === s }"
          @click="filter = s"
        >
          {{ ORDER_STATUS_LABEL[s].toLocaleUpperCase('tr') }} ({{ counts[s] ?? 0 }})
        </button>
      </div>
      <BaseInput v-model="term" class="adm__search" placeholder="Sipariş no, müşteri, telefon veya il ara" aria-label="Siparişlerde ara" />
    </div>

    <div v-if="admin.loading && !admin.orders.length" class="adm__loading" aria-busy="true">
      <BaseSkeleton v-for="i in 4" :key="i" height="64px" />
    </div>
    <EmptyState v-else-if="failed" icon="alert" title="Siparişler yüklenemedi" description="Bağlantıyı ya da yetkini kontrol et.">
      <BaseButton variant="secondary" @click="load">TEKRAR DENE</BaseButton>
    </EmptyState>
    <EmptyState v-else-if="!visible.length" icon="package" :title="admin.orders.length ? 'Bu filtreyle sipariş yok' : 'Henüz sipariş yok'" />
    <OAdminOrderTable v-else :orders="visible" :saving-id="savingId" @status="changeStatus" />
  </div>
</template>

<style scoped>
.adm { display: flex; flex-direction: column; gap: var(--gap); }
.adm__icon { display: grid; place-items: center; background: var(--c-surface-1); border: 1px solid var(--c-border); color: var(--c-text); }
.adm__icon:hover { color: var(--c-accent); border-color: var(--c-accent); }
.adm__stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--gap); }
.adm__stat { display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; }
.adm__stat-label { font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps); color: var(--c-text-dim); }
.adm__stat-value { font-size: var(--fs-xl); color: var(--c-accent); }
.adm__tools { display: flex; flex-direction: column; gap: var(--gap); }
.adm__chips { display: flex; flex-wrap: wrap; gap: 6px; }
.adm__chip {
  padding: 8px 12px; background: var(--c-surface-1); border: 1px solid var(--c-border); color: var(--c-text-muted);
  font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps);
}
.adm__chip:hover { color: var(--c-text); }
.adm__chip.is-on { background: var(--c-accent); border-color: var(--c-accent); color: var(--c-on-accent); }
.adm__loading { display: flex; flex-direction: column; gap: 6px; }
@media (min-width: 768px) { .adm__stats { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
@media (min-width: 1200px) {
  .adm__tools { flex-direction: row; align-items: center; justify-content: space-between; }
  .adm__search { width: 340px; }
}
</style>
