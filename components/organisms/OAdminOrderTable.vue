<script setup lang="ts">
import type { Order, OrderStatus } from '~/types'

/** Yönetim: sipariş listesi. Masaüstünde tablo, mobilde kart; durum satırdan hızlıca değiştirilebilir. */
defineProps<{ orders: Order[]; savingId?: string | null }>()
const emit = defineEmits<{ status: [id: string, status: OrderStatus] }>()

const statusOptions = ORDER_STATUSES.map(s => ({ value: s, label: ORDER_STATUS_LABEL[s] }))
const itemCount = (o: Order) => o.items.reduce((n, i) => n + i.quantity, 0)
const shortId = (id: string) => id.slice(0, 8).toUpperCase()
</script>

<template>
  <div class="aot panel">
    <div class="aot__head" aria-hidden="true">
      <span>SİPARİŞ</span><span>TARİH</span><span>MÜŞTERİ</span><span>ÜRÜN</span><span>TUTAR</span><span>DURUM</span><span />
    </div>
    <ul class="aot__list">
      <li v-for="o in orders" :key="o.id" class="aot__row" :class="`is-${o.status}`">
        <NuxtLink :to="`/yonetim/siparis/${o.id}`" class="aot__id">#{{ shortId(o.id) }}</NuxtLink>
        <span class="aot__date">{{ formatDate(o.createdAt) }}</span>
        <span class="aot__customer">
          <strong>{{ o.address.fullName }}</strong>
          <small>{{ o.address.district }} / {{ o.address.city }}</small>
        </span>
        <span class="aot__count">{{ itemCount(o) }} adet</span>
        <PriceText class="aot__total" :amount="o.total" />
        <BaseSelect
          class="aot__status"
          :model-value="o.status"
          :options="statusOptions"
          :disabled="savingId === o.id"
          :aria-label="`#${shortId(o.id)} siparişinin durumu`"
          @update:model-value="v => emit('status', o.id, v as OrderStatus)"
        />
        <BaseButton class="aot__detail" size="sm" variant="secondary" :to="`/yonetim/siparis/${o.id}`">DETAY</BaseButton>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.aot { padding: 0; }
.aot__head { display: none; }
.aot__list { display: flex; flex-direction: column; }
.aot__row {
  display: grid; grid-template-columns: 1fr auto; gap: 6px 12px; align-items: center;
  padding: 12px 14px; border-bottom: 1px solid var(--c-border); border-left: 3px solid transparent;
}
.aot__row:last-child { border-bottom: 0; }
.aot__row.is-alindi { border-left-color: var(--c-accent); }
.aot__row.is-iptal { opacity: 0.6; }
.aot__id { font-weight: 700; letter-spacing: var(--ls-caps); color: var(--c-accent); }
.aot__date, .aot__count { font-size: var(--fs-xs); color: var(--c-text-muted); }
.aot__customer { display: flex; flex-direction: column; grid-column: 1 / -1; font-size: var(--fs-sm); }
.aot__customer small { color: var(--c-text-muted); }
.aot__total { font-weight: 700; justify-self: end; }
.aot__status { grid-column: 1 / 2; }
.aot__detail { justify-self: end; }

@media (min-width: 1200px) {
  .aot__head, .aot__row { grid-template-columns: 110px 140px minmax(0, 1fr) 80px 100px 180px 90px; gap: 12px; }
  .aot__head {
    display: grid; padding: 10px 14px; border-bottom: 1px solid var(--c-border); border-left: 3px solid transparent;
    font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps); color: var(--c-text-dim);
  }
  .aot__customer, .aot__status { grid-column: auto; }
  .aot__total { justify-self: start; }
}
</style>
