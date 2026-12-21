<script setup lang="ts">
import type { InfoPage } from '~/types'
definePageMeta({ layout: 'info' })

const api = useApi()
const { data, pending, error, refresh } = await useAsyncData('bilgi-kullanim-sartlari', () => api.get<InfoPage>('/pages/kullanim-sartlari'))
const page = computed(() => data.value?.data)

usePageSeo(() => ({ title: page.value?.title ?? 'Kullanım Şartları', description: page.value?.description ?? 'Site kullanım şartları.' }))
</script>

<template>
  <OInfoArticle :page="page" :pending="pending" :error="!!error" fallback-title="Kullanım Şartları" @retry="refresh()" />
</template>
