<script setup lang="ts">
const route = useRoute()
const checkout = useCheckoutStore()
const current = computed(() => route.path.split('/')[2] ?? 'adres')
</script>

<template>
  <div class="co">
    <header class="co__head">
      <div class="co__bar container">
        <BaseLogo />
        <span class="co__secure"><BaseIcon name="shield" :size="18" /> GÜVENLİ ÖDEME</span>
      </div>
    </header>

    <div class="co__body container">
      <CheckoutStepper
        :steps="CHECKOUT_STEPS"
        :current="current"
        :completed="checkout.completed"
        @go="key => navigateTo(`/odeme/${key}`)"
      />
      <div class="co__grid">
        <main class="co__main"><slot /></main>
        <aside class="co__aside"><slot name="summary"><OCheckoutSummary /></slot></aside>
      </div>
    </div>
    <ClientOnly>
      <OAddressFormModal />
      <OToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.co__head { border-bottom: 1px solid var(--c-border); background: var(--c-bg); }
.co__bar { display: flex; align-items: center; justify-content: space-between; height: var(--header-h); }
.co__secure { display: inline-flex; align-items: center; gap: 6px; font-size: var(--fs-xs); font-weight: 600; letter-spacing: var(--ls-caps); color: var(--c-accent); }
.co__body { display: flex; flex-direction: column; gap: 20px; padding-block: 24px 64px; }
.co__grid { display: grid; gap: 20px; }
@media (min-width: 1200px) {
  .co__grid { grid-template-columns: minmax(0, 1fr) 380px; align-items: start; }
  .co__aside { position: sticky; top: 24px; }
}
</style>
