<script setup lang="ts">
import type { ProductSummary } from '~/types'

const route = useRoute()
const router = useRouter()
const { get } = useApi()
const toast = useToast()

const slug = computed(() => String(route.params.slug))
const { data: product, status, refresh } = await useProduct(() => slug.value)
if (!product.value && status.value === 'error') {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı', fatal: true })
}

const { data: related, status: relatedStatus } = useAsyncData(
  () => `related-${slug.value}`,
  async () => (await get<ProductSummary[]>(`/products/${slug.value}/related`, { limit: 8 })).data,
  { watch: [slug], lazy: true },
)

const catalog = useCatalogStore()
const typeName = computed(() => (product.value && catalog.categoryBySlug(product.value.type)?.name) || 'ÜRÜNLER')

async function share() {
  const url = window.location.href
  try {
    if (navigator.share) await navigator.share({ title: product.value?.name, url })
    else {
      await navigator.clipboard.writeText(url)
      toast.success('Bağlantı kopyalandı.')
    }
  } catch {
    // kullanıcı paylaşımı iptal etti
  }
}

usePageSeo(() => ({
  title: product.value?.name ? displayCase(product.value.name) : 'Ürün',
  description: product.value?.description.slice(0, 155) ?? '',
  image: product.value?.images[0]?.src,
  type: 'product',
}))

// Google ürün zengin sonucu için yapılandırılmış veri
useHead(() => ({
  script: product.value
    ? [{
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Product',
          'name': product.value.name,
          'sku': product.value.code,
          'description': product.value.description,
          'image': product.value.images.map(i => i.src),
          'brand': { '@type': 'Brand', 'name': 'THEMETSCO' },
          'aggregateRating': { '@type': 'AggregateRating', 'ratingValue': product.value.rating, 'reviewCount': product.value.reviewCount },
          'offers': { '@type': 'Offer', 'priceCurrency': 'TRY', 'price': product.value.price, 'availability': 'https://schema.org/InStock' },
        }),
      }]
    : [],
}))
</script>

<template>
  <div class="pd container">
    <EmptyState v-if="status === 'error'" icon="alert" title="Ürün yüklenemedi" description="Bağlantı sorunu olabilir.">
      <BaseButton variant="secondary" @click="refresh()">TEKRAR DENE</BaseButton>
    </EmptyState>

    <template v-else-if="product">
      <PageTitleBar :title="product.name" show-back @back="router.back()">
        <template #actions>
          <button type="button" class="pd__icon" aria-label="Paylaş" @click="share"><BaseIcon name="share" :size="18" /></button>
        </template>
      </PageTitleBar>

      <Breadcrumb
        :items="[
          { label: 'Ana sayfa', to: '/' },
          { label: displayCase(typeName), to: `/koleksiyon/${product.type}` },
          { label: displayCase(product.name) },
        ]"
      />

      <div class="pd__grid">
        <OProductGallery :images="product.images" />
        <div class="pd__side">
          <h1 class="sr-only">{{ product.name }}</h1>
          <OProductBuyBox :product="product" />
          <div class="pd__acc">
            <AccordionItem title="AÇIKLAMA" default-open>
              <p class="pd__text">{{ product.description }}</p>
            </AccordionItem>
            <AccordionItem title="ÜRÜN DETAYLARI">
              <ul class="pd__details">
                <li>Ürün kodu: {{ product.code }}</li>
                <li v-for="d in product.details" :key="d">{{ d }}</li>
              </ul>
            </AccordionItem>
            <AccordionItem title="TESLİMAT VE İADE">
              <p class="pd__text">
                Ürünlerimiz siparişe özel üretilir ve 5–7 iş günü içinde kargoya verilir. Kişiye özel üretim nedeniyle
                kusursuz ürünlerde beden değişimi yapılamaz. Ayrıntılar için
                <NuxtLink to="/bilgi/iptal-ve-iade">İptal ve İade</NuxtLink> sayfasına bakabilirsin.
              </p>
            </AccordionItem>
          </div>
        </div>
      </div>

      <ClientOnly>
        <OReviewSection :product="product" />
        <template #fallback><BaseSkeleton height="160px" /></template>
      </ClientOnly>

      <OProductCarousel
        title="BUNLAR DA İLGİNİZİ ÇEKEBİLİR"
        :products="related ?? []"
        :loading="relatedStatus === 'pending'"
      />
    </template>
  </div>
</template>

<style scoped>
.pd { display: flex; flex-direction: column; gap: 16px; }
.pd__icon { display: grid; place-items: center; width: 38px; height: 38px; background: none; border: 1px solid var(--c-border); color: var(--c-text); }
.pd__icon:hover { color: var(--c-accent); border-color: var(--c-accent); }
.pd__grid { display: grid; gap: 16px; }
.pd__side { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.pd__acc { display: flex; flex-direction: column; gap: 8px; }
.pd__text { color: var(--c-text-muted); font-size: var(--fs-sm); line-height: 1.7; }
.pd__text a { color: var(--c-accent); text-decoration: underline; }
.pd__details { display: flex; flex-direction: column; gap: 6px; font-size: var(--fs-sm); color: var(--c-text-muted); list-style: square; padding-left: 1.2em; }
@media (min-width: 1200px) {
  .pd__grid { grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); align-items: start; }
  .pd__side { position: sticky; top: calc(var(--header-h) + 16px); }
}
</style>
