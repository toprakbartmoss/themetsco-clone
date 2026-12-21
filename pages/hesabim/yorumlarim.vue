<script setup lang="ts">
import type { Review } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'Yorumlarım', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const reviews = useReviewsStore()
const toast = useToast()

const state = ref<'loading' | 'ready' | 'error'>('loading')
async function load() {
  state.value = 'loading'
  try {
    await reviews.fetchMine()
    state.value = 'ready'
  } catch {
    state.value = 'error'
  }
}
onMounted(load)

const pendingDelete = ref<Review | null>(null)
const deleting = ref(false)
const confirmOpen = computed({
  get: () => !!pendingDelete.value,
  set: (v: boolean) => { if (!v) pendingDelete.value = null },
})

async function confirmDelete() {
  if (!pendingDelete.value) return
  deleting.value = true
  try {
    await reviews.remove(pendingDelete.value)
    toast.success('Yorum silindi.')
    pendingDelete.value = null
  } catch {
    toast.error('Yorum silinemedi. Lütfen tekrar dene.')
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div class="page">
    <PageTitleBar title="YORUMLARIM" :count="state === 'ready' ? reviews.mine.length : undefined" />

    <div v-if="state === 'loading'" class="page__list" aria-busy="true" aria-label="Yorumlar yükleniyor">
      <BaseSkeleton v-for="i in 2" :key="i" height="110px" />
    </div>

    <EmptyState v-else-if="state === 'error'" icon="alert" title="Yorumlar yüklenemedi" description="Bağlantı sorunu olabilir.">
      <BaseButton variant="secondary" @click="load">TEKRAR DENE</BaseButton>
    </EmptyState>

    <EmptyState v-else-if="!reviews.mine.length" icon="star" title="Henüz yorumun yok" description="Ürün sayfalarından deneyimini paylaşabilirsin.">
      <BaseButton to="/yeni-gelenler">ALIŞVERİŞE BAŞLA</BaseButton>
    </EmptyState>

    <ul v-else class="page__list">
      <li v-for="r in reviews.mine" :key="r.id" class="item">
        <div class="item__head">
          <NuxtLink :to="`/urun/${r.productSlug}`" class="item__product">{{ r.productName }}</NuxtLink>
          <BaseButton size="sm" variant="ghost" @click="pendingDelete = r">
            <template #icon><BaseIcon name="trash" :size="14" /></template>Sil
          </BaseButton>
        </div>
        <ReviewItem :review="r" />
      </li>
    </ul>

    <ModalShell v-model="confirmOpen" title="YORUMU SİL" size="sm">
      <p class="confirm">Bu yorumu silmek istediğine emin misin?</p>
      <template #footer>
        <BaseButton variant="outline" @click="confirmOpen = false">VAZGEÇ</BaseButton>
        <BaseButton :loading="deleting" data-autofocus @click="confirmDelete">SİL</BaseButton>
      </template>
    </ModalShell>
  </div>
</template>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }
.page__list { display: flex; flex-direction: column; gap: 14px; }
.item { display: flex; flex-direction: column; gap: 6px; }
.item__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.item__product { font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.item__product:hover { color: var(--c-accent); }
.confirm { font-size: var(--fs-sm); line-height: 1.6; }
</style>
