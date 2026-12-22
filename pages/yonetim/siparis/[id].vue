<script setup lang="ts">
import type { Order, OrderStatus } from '~/types'

definePageMeta({ layout: 'account', middleware: 'admin' })
useHead({ title: 'Yönetim · Sipariş', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const route = useRoute()
const admin = useAdminStore()
const toast = useToast()

const id = computed(() => String(route.params.id))
const order = ref<Order | null>(null)
const state = ref<'loading' | 'ready' | 'notfound' | 'error'>('loading')
const nextStatus = ref<OrderStatus>('alindi')
const saving = ref(false)

const statusOptions = ORDER_STATUSES.map(s => ({ value: s, label: ORDER_STATUS_LABEL[s] }))
const shortId = computed(() => id.value.slice(0, 8).toUpperCase())

async function load() {
  state.value = 'loading'
  try {
    order.value = await admin.getOrder(id.value)
    state.value = order.value ? 'ready' : 'notfound'
    if (order.value) nextStatus.value = order.value.status
  } catch {
    state.value = 'error'
  }
}
onMounted(load)

async function save() {
  if (!order.value || nextStatus.value === order.value.status) return
  saving.value = true
  try {
    await admin.updateStatus(order.value.id, nextStatus.value)
    order.value = { ...order.value, status: nextStatus.value, updatedAt: new Date().toISOString() }
    toast.success(`Sipariş durumu: ${ORDER_STATUS_LABEL[nextStatus.value]}`)
  } catch {
    toast.error('Durum güncellenemedi.')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="ao">
    <PageTitleBar :title="`SİPARİŞ #${shortId}`" back-to="/yonetim" />

    <div v-if="state === 'loading'" class="ao" aria-busy="true">
      <BaseSkeleton height="90px" />
      <BaseSkeleton height="200px" />
    </div>
    <EmptyState v-else-if="state === 'error'" icon="alert" title="Sipariş yüklenemedi">
      <BaseButton variant="secondary" @click="load">TEKRAR DENE</BaseButton>
    </EmptyState>
    <EmptyState v-else-if="state === 'notfound' || !order" icon="package" title="Sipariş bulunamadı">
      <BaseButton to="/yonetim">SİPARİŞLERE DÖN</BaseButton>
    </EmptyState>

    <template v-else>
      <section class="ao__manage panel" aria-label="Sipariş yönetimi">
        <div class="ao__info">
          <p class="ao__label">MÜŞTERİ</p>
          <p><strong>{{ order.address.fullName }}</strong> · {{ order.address.phone }}</p>
          <p class="ao__muted">Kullanıcı kimliği: {{ order.uid }}</p>
          <p v-if="order.updatedAt" class="ao__muted">Son durum değişikliği: {{ formatDate(order.updatedAt) }}</p>
        </div>
        <form class="ao__status" @submit.prevent="save">
          <FormField v-slot="{ id: fieldId }" label="Sipariş durumu">
            <BaseSelect :id="fieldId" v-model="nextStatus" :options="statusOptions" />
          </FormField>
          <BaseButton type="submit" :loading="saving" :disabled="nextStatus === order.status">DURUMU KAYDET</BaseButton>
        </form>
      </section>

      <OOrderDetail :order="order" />
    </template>
  </div>
</template>

<style scoped>
.ao { display: flex; flex-direction: column; gap: var(--gap); }
.ao__manage { display: grid; gap: 16px; padding: 18px; }
.ao__info { display: flex; flex-direction: column; gap: 4px; font-size: var(--fs-sm); }
.ao__label { font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps); color: var(--c-text-dim); }
.ao__muted { color: var(--c-text-muted); font-size: var(--fs-xs); word-break: break-all; }
.ao__status { display: flex; flex-direction: column; gap: 10px; }
@media (min-width: 768px) {
  .ao__manage { grid-template-columns: minmax(0, 1fr) 300px; align-items: end; }
}
</style>
