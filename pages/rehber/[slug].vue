<script setup lang="ts">
import type { Guide } from '~/types'

definePageMeta({ layout: 'info' })

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const api = useApi()
const { data, pending, error, refresh } = await useAsyncData(
  () => `rehber-${slug.value}`,
  () => api.get<Guide>(`/guides/${slug.value}`),
  { watch: [slug] },
)
const { data: listData } = await useAsyncData('rehber-liste', () => api.get<Guide[]>('/guides'))

if (error.value && (error.value as { statusCode?: number }).statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Rehber bulunamadı', fatal: true })
}

const guide = computed(() => data.value?.data)
const others = computed(() => (listData.value?.data ?? []).filter(g => g.slug !== slug.value))

usePageSeo(() => ({
  title: guide.value?.title ?? 'Rehber',
  description: guide.value?.excerpt ?? 'THEMETSCO rehber yazısı.',
  image: guide.value?.cover,
  type: 'article',
}))

useHead(() => ({
  script: guide.value
    ? [{
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.value.title,
          description: guide.value.excerpt,
          image: guide.value.cover,
          datePublished: guide.value.publishedAt,
        }),
      }]
    : [],
}))
</script>

<template>
  <section class="guide">
    <PageTitleBar :title="guide?.title ?? 'Rehber'" back-to="/rehber" />
    <div v-if="pending && !guide" class="panel guide__body" aria-busy="true">
      <BaseSkeleton height="260px" />
      <BaseSkeleton v-for="n in 4" :key="n" variant="text" height="14px" />
    </div>
    <EmptyState v-else-if="error || !guide" icon="package" title="Rehber yüklenemedi" description="Lütfen tekrar dene.">
      <BaseButton @click="refresh()">TEKRAR DENE</BaseButton>
    </EmptyState>
    <template v-else>
      <article class="panel guide__body">
        <BaseImage :src="guide.cover" :alt="guide.title" ratio="16 / 9" :lazy="false" />
        <time class="guide__date" :datetime="guide.publishedAt">{{ formatDate(guide.publishedAt) }}</time>
        <div class="prose">
          <section v-for="s in guide.sections" :key="s.heading">
            <h2>{{ s.heading }}</h2>
            <p v-for="(p, i) in s.paragraphs" :key="i">{{ p }}</p>
            <ul v-if="s.list?.length"><li v-for="(li, i) in s.list" :key="i">{{ li }}</li></ul>
          </section>
        </div>
      </article>
      <section v-if="others.length" class="others">
        <SectionHeader title="Diğer rehberler" link-to="/rehber" />
        <ul class="others__list">
          <li v-for="g in others" :key="g.slug">
            <NuxtLink :to="`/rehber/${g.slug}`" class="others__link panel">{{ g.title }}<BaseIcon name="arrow-right" :size="16" /></NuxtLink>
          </li>
        </ul>
      </section>
    </template>
  </section>
</template>

<style scoped>
.guide { display: flex; flex-direction: column; gap: 12px; }
.guide__body { display: flex; flex-direction: column; gap: 14px; padding: 16px; }
.guide__date { font-size: var(--fs-xs); font-weight: 600; text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-text-dim); }
.prose { max-width: 820px; }
.others { display: flex; flex-direction: column; gap: 12px; margin-top: 12px; }
.others__list { display: grid; gap: 8px; }
.others__link { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px; font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.others__link:hover { border-color: var(--c-accent); color: var(--c-accent); }
@media (min-width: 768px) { .guide__body { padding: 28px 32px; } .others__list { grid-template-columns: repeat(2, 1fr); } }
</style>
