<script setup lang="ts">
import type { Product } from '~/types'

/** Ürün yorumları: Firestore'dan istemcide okunur; girişli kullanıcı yorum yazabilir */
const props = defineProps<{ product: Pick<Product, 'id' | 'slug' | 'name' | 'rating' | 'reviewCount'> }>()

const reviews = useReviewsStore()
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()

const loading = ref(true)
const failed = ref(false)
const list = computed(() => reviews.byProduct[props.product.id] ?? [])

const rating = ref(0)
const { values, errors, touch, validate, reset } = useFormValidation(
  { comment: '' },
  { comment: [rules.required('Yorumunuzu yazın.'), rules.minLength(10), rules.maxLength(1000)] },
)
const ratingError = ref('')
const sending = ref(false)

async function load() {
  loading.value = true
  failed.value = false
  try {
    await reviews.fetchForProduct(props.product.id)
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}
onMounted(load)

async function submit() {
  ratingError.value = rating.value ? '' : 'Puan verin.'
  if (!validate() || !rating.value) return
  sending.value = true
  try {
    await reviews.add({ productId: props.product.id, productSlug: props.product.slug, productName: props.product.name, rating: rating.value, comment: values.comment.trim() })
    toast.success('Yorumun yayınlandı. Teşekkürler!')
    reset()
    rating.value = 0
  } catch {
    toast.error('Yorum gönderilemedi.')
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section id="yorumlar" class="rv">
    <SectionHeader title="DEĞERLENDİRMELER" />

    <div class="rv__summary panel">
      <span class="rv__score">{{ product.rating.toFixed(1) }}</span>
      <div>
        <RatingStars :value="product.rating" :size="18" />
        <p class="rv__count">{{ product.reviewCount + list.length }} değerlendirme</p>
      </div>
    </div>

    <form v-if="auth.isLoggedIn" class="rv__form panel" novalidate @submit.prevent="submit">
      <p class="rv__label">PUANIN</p>
      <div class="rv__stars" role="radiogroup" aria-label="Puan">
        <button
          v-for="n in 5"
          :key="n"
          type="button"
          role="radio"
          :aria-checked="rating === n"
          :aria-label="`${n} yıldız`"
          class="rv__star"
          :class="{ 'is-on': n <= rating }"
          @click="rating = n"
        >
          <BaseIcon name="star" :size="24" />
        </button>
      </div>
      <p v-if="ratingError" class="rv__error">{{ ratingError }}</p>
      <FormField v-slot="{ id, invalid, describedby }" label="Yorumun" :error="errors.comment" required>
        <BaseTextarea :id="id" v-model="values.comment" :rows="4" :invalid="invalid" :aria-describedby="describedby" @blur="touch('comment')" />
      </FormField>
      <BaseButton type="submit" :loading="sending">YORUMU GÖNDER</BaseButton>
    </form>
    <div v-else class="rv__login panel">
      <p>Yorum yazmak için giriş yapmalısın.</p>
      <BaseButton variant="secondary" size="sm" @click="ui.openModal('login')">GİRİŞ YAP</BaseButton>
    </div>

    <BaseSpinner v-if="loading" />
    <EmptyState v-else-if="failed" icon="alert" title="Yorumlar yüklenemedi">
      <BaseButton variant="secondary" size="sm" @click="load">TEKRAR DENE</BaseButton>
    </EmptyState>
    <p v-else-if="!list.length" class="rv__empty">Bu ürün için henüz yazılı yorum yok. İlk yorumu sen yaz!</p>
    <ul v-else class="rv__list">
      <li v-for="r in list" :key="r.id"><ReviewItem :review="r" /></li>
    </ul>
  </section>
</template>

<style scoped>
.rv { display: flex; flex-direction: column; gap: 12px; }
.rv__summary { display: flex; align-items: center; gap: 16px; padding: 16px; }
.rv__score { font-size: 2.5rem; font-weight: 700; color: var(--c-accent); line-height: 1; }
.rv__count { margin-top: 4px; font-size: var(--fs-sm); color: var(--c-text-muted); }
.rv__form { display: flex; flex-direction: column; gap: 12px; padding: 16px; }
.rv__label { font-size: var(--fs-xs); font-weight: 700; letter-spacing: var(--ls-caps); }
.rv__stars { display: flex; gap: 4px; }
.rv__star { padding: 2px; background: none; border: 0; color: var(--c-border-strong); }
.rv__star.is-on, .rv__star:hover { color: var(--c-accent); }
.rv__error { color: var(--c-danger); font-size: var(--fs-sm); }
.rv__login { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; font-size: var(--fs-sm); color: var(--c-text-muted); }
.rv__empty { color: var(--c-text-muted); font-size: var(--fs-sm); }
.rv__list { display: flex; flex-direction: column; gap: 8px; }
</style>
