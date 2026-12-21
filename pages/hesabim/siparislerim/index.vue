<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'Siparişlerim', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const orders = useOrdersStore()
const state = ref<'loading' | 'ready' | 'error'>('loading')

async function load() {
  state.value = 'loading'
  try {
    await orders.fetch()
    state.value = 'ready'
  } catch {
    state.value = 'error'
  }
}
onMounted(load)
</script>

<template>
  <div class="page">
    <PageTitleBar title="SİPARİŞLERİM" :count="state === 'ready' ? orders.list.length : undefined" />

    <div v-if="state === 'loading'" class="page__list" aria-busy="true" aria-label="Siparişler yükleniyor">
      <BaseSkeleton v-for="i in 3" :key="i" height="76px" />
    </div>

    <EmptyState v-else-if="state === 'error'" icon="alert" title="Siparişler yüklenemedi" description="Bağlantı sorunu olabilir.">
      <BaseButton variant="secondary" @click="load">TEKRAR DENE</BaseButton>
    </EmptyState>

    <EmptyState v-else-if="!orders.list.length" icon="package" title="Henüz siparişin yok" description="İlk siparişini verdiğinde burada takip edebilirsin.">
      <BaseButton to="/yeni-gelenler">ALIŞVERİŞE BAŞLA</BaseButton>
    </EmptyState>

    <ul v-else class="page__list">
      <li v-for="o in orders.list" :key="o.id"><OrderRow :order="o" :to="`/hesabim/siparislerim/${o.id}`" /></li>
    </ul>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }
.page__list { display: flex; flex-direction: column; gap: 10px; }
</style>
