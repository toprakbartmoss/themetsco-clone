<script setup lang="ts">
import type { Address } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'Adreslerim', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const addresses = useAddressesStore()
const ui = useUiStore()
const toast = useToast()

const state = ref<'loading' | 'ready' | 'error'>('loading')
async function load() {
  state.value = 'loading'
  try {
    await addresses.fetch()
    state.value = 'ready'
  } catch {
    state.value = 'error'
  }
}
onMounted(load)

const pendingDelete = ref<Address | null>(null)
const deleting = ref(false)
const confirmOpen = computed({
  get: () => !!pendingDelete.value,
  set: (v: boolean) => { if (!v) pendingDelete.value = null },
})

async function confirmDelete() {
  if (!pendingDelete.value) return
  deleting.value = true
  try {
    await addresses.remove(pendingDelete.value.id)
    toast.success('Adres silindi.')
    pendingDelete.value = null
  } catch {
    toast.error('Adres silinemedi. Lütfen tekrar dene.')
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="page">
    <PageTitleBar title="ADRESLERİM" :count="state === 'ready' ? addresses.list.length : undefined">
      <template #actions>
        <BaseButton size="sm" @click="ui.openAddressForm(null)">YENİ ADRES EKLE</BaseButton>
      </template>
    </PageTitleBar>

    <div v-if="state === 'loading'" class="page__grid" aria-busy="true" aria-label="Adresler yükleniyor">
      <BaseSkeleton v-for="i in 2" :key="i" height="140px" />
    </div>

    <EmptyState v-else-if="state === 'error'" icon="alert" title="Adresler yüklenemedi" description="Bağlantı sorunu olabilir.">
      <BaseButton variant="secondary" @click="load">TEKRAR DENE</BaseButton>
    </EmptyState>

    <EmptyState v-else-if="!addresses.list.length" icon="map-pin" title="Kayıtlı adresin yok" description="Siparişlerinde hızlıca kullanmak için bir adres ekle.">
      <BaseButton @click="ui.openAddressForm(null)">YENİ ADRES EKLE</BaseButton>
    </EmptyState>

    <ul v-else class="page__grid">
      <li v-for="a in addresses.list" :key="a.id">
        <AddressCard :address="a" @edit="ui.openAddressForm(a)" @delete="pendingDelete = a" />
      </li>
    </ul>

    <ModalShell v-model="confirmOpen" title="ADRESİ SİL" size="sm">
      <p class="confirm">Adresi silmek istediğine emin misin?</p>
      <p v-if="pendingDelete" class="confirm confirm--muted">{{ pendingDelete.title }} · {{ pendingDelete.line }}</p>
      <template #footer>
        <BaseButton variant="outline" @click="confirmOpen = false">VAZGEÇ</BaseButton>
        <BaseButton :loading="deleting" data-autofocus @click="confirmDelete">SİL</BaseButton>
      </template>
    </ModalShell>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }
.page__grid { display: grid; gap: 12px; }
.page__grid > li { display: contents; }
.confirm { font-size: var(--fs-sm); line-height: 1.6; }
.confirm--muted { margin-top: 8px; color: var(--c-text-muted); }
@media (min-width: 768px) { .page__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
</style>
