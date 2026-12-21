<script setup lang="ts">
import type { InfoPage } from '~/types'

definePageMeta({ layout: 'info' })

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const api = useApi()
const { data, pending, error, refresh } = await useAsyncData(
  () => `bilgi-${slug.value}`,
  () => api.get<InfoPage>(`/pages/${slug.value}`),
  { watch: [slug] },
)
const page = computed(() => data.value?.data)

// Bilinmeyen slug: API 404 döner
if (error.value) {
  const status = (error.value as { statusCode?: number }).statusCode
  if (status === 404) throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })
}

usePageSeo(() => ({ title: page.value?.title ?? 'Bilgi', description: page.value?.description ?? 'THEMETSCO yardım ve bilgi sayfası.' }))
</script>

<template>
  <OInfoArticle :page="page" :pending="pending" :error="!!error" fallback-title="Bilgi" @retry="refresh()" />
</template>
