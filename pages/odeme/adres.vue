<script setup lang="ts">
const addresses = useAddressesStore()
const checkout = useCheckoutStore()
const ui = useUiStore()
const failed = ref(false)
const error = ref('')

onMounted(async () => {
  try {
    await addresses.fetch()
    if (!checkout.address && addresses.defaultAddress) checkout.setAddress(addresses.defaultAddress)
  } catch {
    failed.value = true
  }
})

function next() {
  if (!checkout.address) {
    error.value = 'Devam etmek için bir teslimat adresi seç.'
    return
  }
  navigateTo('/odeme/kargo')
}
</script>

<template>
  <section class="step">
    <h1 class="step__title"><SectionMarker /> TESLİMAT ADRESİ</h1>

    <BaseSpinner v-if="addresses.loading" />
    <EmptyState v-else-if="failed" icon="alert" title="Adresler yüklenemedi" />
    <template v-else>
      <div v-if="addresses.list.length" class="step__grid" role="radiogroup" aria-label="Teslimat adresi">
        <AddressCard
          v-for="a in addresses.list"
          :key="a.id"
          :address="a"
          selectable
          :deletable="false"
          :selected="checkout.address?.id === a.id"
          @select="checkout.setAddress(a); error = ''"
          @edit="ui.openAddressForm(a)"
        />
      </div>
      <EmptyState v-else icon="map-pin" title="Kayıtlı adresin yok" description="Siparişini teslim edebilmemiz için bir adres ekle." />

      <BaseButton variant="outline" @click="ui.openAddressForm(null)">
        YENİ ADRES EKLE <template #icon><BaseIcon name="plus" :size="18" /></template>
      </BaseButton>
    </template>

    <p v-if="error" class="step__error" role="alert">{{ error }}</p>
    <div class="step__nav">
      <BaseButton variant="secondary" to="/sepet">SEPETE DÖN</BaseButton>
      <BaseButton @click="next">KARGO SEÇİMİNE GEÇ</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.step { display: flex; flex-direction: column; gap: 16px; }
.step__title { display: flex; align-items: center; gap: 10px; font-size: var(--fs-lg); letter-spacing: var(--ls-caps); }
.step__grid { display: grid; gap: 10px; }
.step__error { color: var(--c-danger); font-size: var(--fs-sm); }
.step__nav { display: flex; justify-content: space-between; gap: 10px; padding-top: 8px; border-top: 1px solid var(--c-border); }
@media (min-width: 768px) { .step__grid { grid-template-columns: 1fr 1fr; } }
</style>
