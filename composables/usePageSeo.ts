interface PageSeo {
  title: string
  description: string
  image?: string
  type?: 'website' | 'product' | 'article'
}

/** Herkese açık sayfalarda başlık, açıklama ve Open Graph etiketleri */
export function usePageSeo(input: () => PageSeo) {
  const url = useRequestURL()
  useSeoMeta({
    title: () => input().title,
    description: () => input().description,
    ogTitle: () => `${input().title} | THEMETSCO`,
    ogDescription: () => input().description,
    ogImage: () => (input().image ? new URL(input().image!, url.origin).href : undefined),
    ogType: () => (input().type === 'article' ? 'article' : 'website'),
    ogSiteName: 'THEMETSCO',
    ogLocale: 'tr_TR',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: () => url.origin + url.pathname }] })
}
