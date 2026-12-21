<script setup lang="ts">
import type { FaqItem } from '~/types'

definePageMeta({ layout: 'info' })

const api = useApi()
const { data, pending, error, refresh } = await useAsyncData('bilgi-sss', () => api.get<FaqItem[]>('/faq'))
const items = computed(() => data.value?.data ?? [])

usePageSeo(() => ({ title: 'Sıkça Sorulan Sorular', description: 'Sipariş, kargo, ödeme, iade ve beden hakkında merak edilenler.' }))

useHead(() => ({
  script: items.value.length
    ? [{
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.value.map(i => ({
            '@type': 'Question',
            name: i.question,
            acceptedAnswer: { '@type': 'Answer', text: i.answer },
          })),
        }),
      }]
    : [],
}))
</script>

<template>
  <section class="faq">
    <PageTitleBar title="Sıkça Sorulan Sorular" />
    <div v-if="pending && !items.length" class="faq__list" aria-busy="true">
      <BaseSkeleton v-for="n in 6" :key="n" height="52px" />
    </div>
    <EmptyState v-else-if="error" icon="package" title="Sorular yüklenemedi" description="Lütfen tekrar dene.">
      <BaseButton @click="refresh()">TEKRAR DENE</BaseButton>
    </EmptyState>
    <div v-else class="faq__list">
      <AccordionItem v-for="i in items" :key="i.question" :title="i.question">{{ i.answer }}</AccordionItem>
    </div>
  </section>
</template>

<style scoped>
.faq { display: flex; flex-direction: column; gap: 12px; }
.faq__list { display: flex; flex-direction: column; gap: 8px; }
</style>
