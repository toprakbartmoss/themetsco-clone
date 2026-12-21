<script setup lang="ts">
import type { InfoPage } from '~/types'

definePageMeta({ layout: 'info' })

const api = useApi()
const { data, pending, error, refresh } = await useAsyncData('bilgi-biz-kimiz', () => api.get<InfoPage>('/pages/biz-kimiz'))
const page = computed(() => data.value?.data)

usePageSeo(() => ({ title: page.value?.title ?? 'Biz Kimiz', description: page.value?.description ?? 'THEMETSCO hakkında.' }))

const stats = [
  { value: 'Siparişe özel', label: 'üretim' },
  { value: '5–7 iş günü', label: 'hazırlık süresi' },
  { value: '3.500 TL üzeri', label: 'ücretsiz kargo' },
]
</script>

<template>
  <OInfoArticle :page="page" :pending="pending" :error="!!error" fallback-title="Biz Kimiz" @retry="refresh()">
    <template #before>
      <ul class="stats">
        <li v-for="s in stats" :key="s.value" class="stats__item">
          <strong class="stats__value">{{ s.value }}</strong>
          <span class="stats__label">{{ s.label }}</span>
        </li>
      </ul>
    </template>
  </OInfoArticle>
</template>

<style scoped>
.stats { display: grid; gap: 8px; }
.stats__item { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px; background: var(--c-surface-2); border: 1px solid var(--c-border); border-left: 3px solid var(--c-accent); }
.stats__value { font-size: var(--fs-lg); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-accent); }
.stats__label { font-size: var(--fs-sm); color: var(--c-text-muted); }
@media (min-width: 768px) { .stats { grid-template-columns: repeat(3, 1fr); } }
</style>
