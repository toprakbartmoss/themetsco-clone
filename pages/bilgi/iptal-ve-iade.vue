<script setup lang="ts">
import type { InfoPage } from '~/types'
definePageMeta({ layout: 'info' })

const api = useApi()
const { data, pending, error, refresh } = await useAsyncData('bilgi-iptal-ve-iade', () => api.get<InfoPage>('/pages/iptal-ve-iade'))
const page = computed(() => data.value?.data)

usePageSeo(() => ({ title: page.value?.title ?? 'İptal ve İade', description: page.value?.description ?? 'Sipariş iptali ve iade koşulları.' }))
</script>

<template>
  <OInfoArticle :page="page" :pending="pending" :error="!!error" fallback-title="İptal ve İade" @retry="refresh()" />
</template>
