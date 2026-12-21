<script setup lang="ts">
import type { Campaign } from '~/types'

/** Kampanya listesi kartı: banner, başlık, tarih aralığı ve kupon kodu */
const props = defineProps<{ campaign: Campaign }>()

const toast = useToast()

async function copy() {
  const code = props.campaign.couponCode
  if (!code) return
  try {
    await navigator.clipboard.writeText(code)
    toast.success(`Kupon kodu kopyalandı: ${code}`)
  } catch {
    toast.error('Kopyalanamadı, kodu elle seçip kopyalayabilirsin.')
  }
}
</script>

<template>
  <article class="cc panel">
    <NuxtLink :to="`/kampanya/${campaign.slug}`" class="cc__link">
      <BaseImage :src="campaign.banner" :alt="campaign.title" ratio="16/9" />
      <div class="cc__body">
        <h2 class="cc__title">{{ campaign.title }}</h2>
        <p class="cc__sub">{{ campaign.subtitle }}</p>
        <p class="cc__dates">{{ formatDate(campaign.startsAt) }} – {{ formatDate(campaign.endsAt) }}</p>
      </div>
    </NuxtLink>
    <div v-if="campaign.couponCode" class="cc__coupon">
      <span class="cc__code">{{ campaign.couponCode }}</span>
      <BaseButton variant="secondary" size="sm" @click="copy">KOPYALA</BaseButton>
    </div>
  </article>
</template>

<style scoped>
.cc { display: flex; flex-direction: column; height: 100%; border-radius: 0; }
.cc:hover { border-color: var(--c-accent); }
.cc__link { display: flex; flex-direction: column; flex: 1; }
.cc__body { display: flex; flex-direction: column; gap: 6px; padding: 14px; }
.cc__title { font-size: var(--fs-md); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.cc__sub { font-size: var(--fs-sm); color: var(--c-text-muted); }
.cc__dates { font-size: var(--fs-xs); color: var(--c-text-dim); }
.cc__coupon { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 14px 14px; }
.cc__code { padding: 6px 12px; border: 1px dashed var(--c-accent); color: var(--c-accent); font-size: var(--fs-sm); font-weight: 700; letter-spacing: var(--ls-caps); }
</style>
