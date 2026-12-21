<script setup lang="ts">
import type { Review } from '~/types'

const props = defineProps<{ review: Review }>()
const fmt = new Intl.DateTimeFormat('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })
const date = computed(() => fmt.format(new Date(props.review.createdAt)))
</script>

<template>
  <article class="rev">
    <header class="rev__head">
      <RatingStars :value="review.rating" />
      <span class="rev__author">{{ review.authorName }}</span>
      <time class="rev__date" :datetime="review.createdAt">{{ date }}</time>
    </header>
    <p class="rev__text">{{ review.comment }}</p>
  </article>
</template>

<style scoped>
.rev { display: flex; flex-direction: column; gap: 8px; padding: 16px; background: var(--c-surface-1); border: 1px solid var(--c-border); }
.rev__head { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; }
.rev__author { font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.rev__date { margin-left: auto; font-size: var(--fs-xs); color: var(--c-text-dim); }
.rev__text { font-size: var(--fs-sm); line-height: 1.6; color: var(--c-text-muted); }
</style>
