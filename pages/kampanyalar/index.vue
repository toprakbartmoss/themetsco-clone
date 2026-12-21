<script setup lang="ts">
import type { Campaign } from '~/types'

const { get } = useApi()

const { data: campaigns, status, refresh } = await useAsyncData('campaigns', async () => (await get<Campaign[]>('/campaigns')).data)

usePageSeo(() => ({
  title: 'Kampanyalar',
  description: 'Güncel kampanyalar, indirimler ve kupon kodları. Seçili oversize tişört, hoodie ve eşofmanlarda fırsatları kaçırma.',
}))
</script>

<template>
  <div class="camp container">
    <PageTitleBar title="KAMPANYALAR" :count="campaigns?.length" back-to="/" />

    <EmptyState v-if="status === 'error'" icon="alert" title="Kampanyalar yüklenemedi" description="Sunucuya ulaşılamadı.">
      <BaseButton variant="secondary" @click="refresh()">TEKRAR DENE</BaseButton>
    </EmptyState>
    <EmptyState v-else-if="!campaigns?.length" title="Şu an aktif kampanya yok" description="Yeni kampanyalar için bizi takip et.">
      <BaseButton variant="secondary" to="/yeni-gelenler">YENİ GELENLER</BaseButton>
    </EmptyState>
    <ul v-else class="camp__grid">
      <li v-for="c in campaigns" :key="c.slug"><OCampaignCard :campaign="c" /></li>
    </ul>
  </div>
</template>

<style scoped>
.camp { display: flex; flex-direction: column; gap: var(--gap); }
.camp__grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--gap); list-style: none; padding: 0; margin: 0; }
@media (min-width: 768px) { .camp__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1200px) { .camp__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
