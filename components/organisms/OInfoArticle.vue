<script setup lang="ts">
import type { InfoPage } from '~/types'

defineProps<{ page: InfoPage | null | undefined; pending?: boolean; error?: boolean; fallbackTitle: string }>()
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <section class="article">
    <PageTitleBar :title="page?.title ?? fallbackTitle" />
    <div v-if="pending && !page" class="article__body panel" aria-busy="true">
      <BaseSkeleton variant="text" width="30%" height="14px" />
      <BaseSkeleton v-for="n in 6" :key="n" variant="text" :width="n % 3 === 0 ? '70%' : '100%'" height="14px" />
    </div>
    <EmptyState v-else-if="error || !page" icon="package" title="İçerik yüklenemedi" description="Sayfa içeriğine şu an ulaşılamıyor. Lütfen tekrar dene.">
      <BaseButton @click="emit('retry')">TEKRAR DENE</BaseButton>
    </EmptyState>
    <template v-else>
      <div class="article__body panel">
        <slot name="before" />
        <p class="article__date">Son güncelleme: {{ formatDate(page.updatedAt) }}</p>
        <div class="prose">
          <section v-for="s in page.sections" :key="s.heading">
            <h2>{{ s.heading }}</h2>
            <p v-for="(p, i) in s.paragraphs" :key="i">{{ p }}</p>
            <ul v-if="s.list?.length">
              <li v-for="(li, i) in s.list" :key="i">{{ li }}</li>
            </ul>
          </section>
        </div>
        <slot name="after" />
      </div>
    </template>
  </section>
</template>

<style scoped>
.article { display: flex; flex-direction: column; gap: 12px; }
.article__body { display: flex; flex-direction: column; gap: 14px; padding: 20px 16px; }
.article__date { font-size: var(--fs-xs); font-weight: 600; text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-text-dim); }
.prose { max-width: 820px; }
.prose :deep(h2:first-child) { margin-top: 0; }
@media (min-width: 768px) { .article__body { padding: 28px 32px; } }
</style>
