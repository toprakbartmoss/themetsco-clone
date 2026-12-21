<script setup lang="ts">
import type { Guide } from '~/types'

definePageMeta({ layout: 'info' })

const api = useApi()
const { data, pending, error, refresh } = await useAsyncData('rehber-liste', () => api.get<Guide[]>('/guides'))
const guides = computed(() => data.value?.data ?? [])

usePageSeo(() => ({ title: 'Rehber', description: 'Beden seçimi, baskı bakımı ve kombin önerileri.' }))
</script>

<template>
  <section class="guides">
    <PageTitleBar title="Rehber" />
    <div v-if="pending && !guides.length" class="grid" aria-busy="true">
      <BaseSkeleton v-for="n in 3" :key="n" height="320px" />
    </div>
    <EmptyState v-else-if="error" icon="package" title="Rehberler yüklenemedi" description="Lütfen tekrar dene.">
      <BaseButton @click="refresh()">TEKRAR DENE</BaseButton>
    </EmptyState>
    <div v-else class="grid">
      <NuxtLink v-for="g in guides" :key="g.slug" :to="`/rehber/${g.slug}`" class="card panel">
        <BaseImage :src="g.cover" :alt="g.title" ratio="16 / 9" />
        <div class="card__body">
          <time class="card__date" :datetime="g.publishedAt">{{ formatDate(g.publishedAt) }}</time>
          <h2 class="card__title">{{ g.title }}</h2>
          <p class="card__excerpt">{{ g.excerpt }}</p>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.guides { display: flex; flex-direction: column; gap: 12px; }
.grid { display: grid; gap: 12px; }
.card { display: flex; flex-direction: column; transition: border-color 0.15s var(--ease); }
.card:hover { border-color: var(--c-accent); }
.card__body { display: flex; flex-direction: column; gap: 8px; padding: 16px; }
.card__date { font-size: var(--fs-xs); text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-text-dim); }
.card__title { font-size: var(--fs-lg); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.card:hover .card__title { color: var(--c-accent); }
.card__excerpt { font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.6; }
@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1200px) { .grid { grid-template-columns: repeat(3, 1fr); } }
</style>
