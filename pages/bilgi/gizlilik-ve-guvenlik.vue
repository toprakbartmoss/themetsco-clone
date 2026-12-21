<script setup lang="ts">
import type { InfoPage } from '~/types'
definePageMeta({ layout: 'info' })

const api = useApi()
const { data, pending, error, refresh } = await useAsyncData('bilgi-gizlilik-ve-guvenlik', () => api.get<InfoPage>('/pages/gizlilik-ve-guvenlik'))
const page = computed(() => data.value?.data)

usePageSeo(() => ({ title: page.value?.title ?? 'Gizlilik ve Güvenlik', description: page.value?.description ?? 'Kişisel verilerin korunması ve güvenli alışveriş.' }))
</script>

<template>
  <OInfoArticle :page="page" :pending="pending" :error="!!error" fallback-title="Gizlilik ve Güvenlik" @retry="refresh()" />
</template>
