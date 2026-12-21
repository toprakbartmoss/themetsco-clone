<script setup lang="ts">
import type { ApiResponse, Campaign, PageMeta, ProductSort, ProductSummary } from '~/types'
import type { SelectOption } from '~/components/atoms/BaseSelect.vue'

interface CampaignPayload { campaign: Campaign; products: ProductSummary[] }

const route = useRoute()
const router = useRouter()
const { get } = useApi()
const toast = useToast()

const slug = computed(() => String(route.params.slug))

const SORTS: SelectOption[] = [
  { value: 'yeni', label: 'En yeniler' },
  { value: 'cok-satan', label: 'En çok satanlar' },
  { value: 'fiyat-artan', label: 'Fiyat: düşükten yükseğe' },
  { value: 'fiyat-azalan', label: 'Fiyat: yüksekten düşüğe' },
  { value: 'indirim', label: 'İndirim oranı' },
]
const sort = computed<string>({
  get: () => {
    const v = route.query.sirala
    const s = Array.isArray(v) ? v[0] : v
    return SORTS.some(o => o.value === s) ? (s as string) : ''
  },
  set: (v) => router.push({ query: v ? { sirala: v } : {} }),
})

const { data, status, refresh } = await useAsyncData(
  () => `campaign-${slug.value}-${sort.value}`,
  async () => {
    try {
      return await get<CampaignPayload>(`/campaigns/${slug.value}`, { sort: (sort.value || undefined) as ProductSort | undefined, page: 1 })
    } catch (err) {
      if (err && typeof err === 'object' && 'statusCode' in err && err.statusCode === 404) return null
      throw err
    }
  },
  { watch: [slug, sort] },
)
refreshIfPrerendered(route.query, refresh)
if (!data.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kampanya bulunamadı', fatal: true })
}

const campaign = computed(() => data.value?.data.campaign ?? null)

// "Daha fazla" ile gelen sayfalar; sıralama değişince sıfırlanır
const extra = ref<ProductSummary[]>([])
const extraMeta = ref<PageMeta | null>(null)
const loadingMore = ref(false)
watch([slug, sort], () => { extra.value = []; extraMeta.value = null })

const items = computed(() => [...(data.value?.data.products ?? []), ...extra.value])
const meta = computed(() => extraMeta.value ?? data.value?.meta ?? null)
const hasMore = computed(() => !!meta.value && meta.value.page < meta.value.totalPages)

async function loadMore() {
  if (!meta.value || !hasMore.value || loadingMore.value) return
  loadingMore.value = true
  try {
    const res: ApiResponse<CampaignPayload> = await get<CampaignPayload>(`/campaigns/${slug.value}`, {
      sort: (sort.value || undefined) as ProductSort | undefined,
      page: meta.value.page + 1,
    })
    extra.value = [...extra.value, ...res.data.products]
    extraMeta.value = res.meta ?? extraMeta.value
  } finally {
    loadingMore.value = false
  }
}

async function copy() {
  const code = campaign.value?.couponCode
  if (!code) return
  try {
    await navigator.clipboard.writeText(code)
    toast.success(`Kupon kodu kopyalandı: ${code}`)
  } catch {
    toast.error('Kopyalanamadı, kodu elle seçip kopyalayabilirsin.')
  }
}

usePageSeo(() => ({
  title: campaign.value?.title ?? 'Kampanya',
  description: campaign.value?.description ?? '',
  image: campaign.value?.banner,
}))
</script>

<template>
  <div v-if="campaign" class="cp">
    <section class="cp__hero">
      <BaseImage :src="campaign.banner" :alt="campaign.title" ratio="21/9" class="cp__banner" />
      <div class="cp__overlay">
        <div class="container cp__inner">
          <BaseBadge v-if="campaign.discountRate">%{{ campaign.discountRate }} İNDİRİM</BaseBadge>
          <h1 class="cp__title">{{ campaign.title }}</h1>
          <p class="cp__sub">{{ campaign.subtitle }}</p>
          <p class="cp__desc">{{ campaign.description }}</p>
          <div class="cp__meta">
            <div v-if="campaign.couponCode" class="cp__coupon">
              <span class="cp__code">{{ campaign.couponCode }}</span>
              <BaseButton variant="secondary" size="sm" @click="copy">KOPYALA</BaseButton>
            </div>
            <p class="cp__end">Son gün: {{ formatDate(campaign.endsAt) }}</p>
          </div>
        </div>
      </div>
    </section>

    <div class="cp__list container">
      <div class="cp__bar">
        <PageTitleBar title="KAMPANYALI ÜRÜNLER" :count="meta?.total" back-to="/kampanyalar" />
        <label class="cp__sort">
          <span class="cp__sort-label">SIRALA</span>
          <BaseSelect v-model="sort" :options="SORTS" placeholder="Varsayılan" />
        </label>
      </div>

      <OProductGrid
        :products="items"
        :loading="status === 'pending' && !items.length"
        :error="status === 'error'"
        @retry="refresh()"
      />
      <LoadMore :shown="hasMore" :loading="loadingMore" @load="loadMore" />
    </div>
  </div>
</template>

<style scoped>
.cp { display: flex; flex-direction: column; gap: 24px; }
.cp__hero { position: relative; }
.cp__banner { width: 100%; min-height: 320px; }
.cp__banner :deep(img) { width: 100%; height: 100%; object-fit: cover; }
.cp__overlay { position: absolute; inset: 0; display: flex; align-items: flex-end; background: linear-gradient(to top, var(--c-bg), transparent 80%); }
.cp__inner { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding-bottom: 20px; }
.cp__title { font-size: var(--fs-xl); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.cp__sub { font-size: var(--fs-md); font-weight: 700; color: var(--c-accent); }
.cp__desc { display: none; max-width: 640px; font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.6; }
.cp__meta { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
.cp__coupon { display: flex; align-items: center; gap: 10px; padding: 6px 6px 6px 12px; border: 1px dashed var(--c-accent); background: var(--c-surface-1); }
.cp__code { font-size: var(--fs-md); font-weight: 700; letter-spacing: var(--ls-caps); color: var(--c-accent); }
.cp__end { font-size: var(--fs-sm); color: var(--c-text-muted); }
.cp__list { display: flex; flex-direction: column; gap: var(--gap); }
.cp__bar { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
.cp__sort { display: flex; align-items: center; gap: 10px; }
.cp__sort-label { font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps); color: var(--c-text-muted); }
@media (min-width: 768px) {
  .cp__banner { min-height: 380px; }
  .cp__desc { display: block; }
  .cp__title { font-size: var(--fs-2xl); }
  .cp__bar { grid-template-columns: minmax(0, 1fr) 280px; align-items: center; }
}
</style>
