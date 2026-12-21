<script setup lang="ts">
// Giriş yoksa üst sayfa (hesabim.vue) giriş kartını gösterir; bu yüzden burada auth middleware'i yok
definePageMeta({ layout: 'account' })
useHead({ title: 'Profilim', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const auth = useAuthStore()
const orders = useOrdersStore()
const addresses = useAddressesStore()
const favorites = useFavoritesStore()
const toast = useToast()

const optionalPhone = (): Rule => v => (v.trim() ? rules.phoneTR()(v) : null)

const { values, errors, touch, validate } = useFormValidation(
  { displayName: auth.user?.displayName ?? '', phone: auth.user?.phone ?? '' },
  { displayName: [rules.required('Ad soyad girin.'), rules.minLength(3), rules.maxLength(60)], phone: [optionalPhone()] },
)
const FIELD_IDS = { displayName: 'profil-name', phone: 'profil-phone' } as const

const saving = ref(false)
const formError = ref('')
const dirty = computed(() =>
  values.displayName.trim() !== (auth.user?.displayName ?? '') || values.phone.trim() !== (auth.user?.phone ?? ''),
)

async function onSubmit() {
  formError.value = ''
  if (!validate()) {
    await nextTick()
    const first = (Object.keys(FIELD_IDS) as (keyof typeof FIELD_IDS)[]).find(k => errors[k])
    if (first) document.getElementById(FIELD_IDS[first])?.focus()
    return
  }
  saving.value = true
  try {
    await auth.updateProfileData({ displayName: values.displayName.trim(), phone: values.phone.trim() })
    toast.success('Profilin güncellendi.')
  } catch {
    formError.value = 'Profil kaydedilemedi. Lütfen tekrar dene.'
  } finally {
    saving.value = false
  }
}

// sayaçlar: ucuz iki sorgu, başarısız olursa sayaç gizlenir
const countsLoaded = ref(false)
onMounted(async () => {
  await Promise.allSettled([orders.fetch(), addresses.fetch()])
  countsLoaded.value = true
})

const quickLinks = computed(() => [
  { label: 'SİPARİŞLERİM', to: '/hesabim/siparislerim', count: countsLoaded.value ? orders.list.length : null },
  { label: 'ADRESLERİM', to: '/hesabim/adreslerim', count: countsLoaded.value ? addresses.list.length : null },
  { label: 'İSTEK LİSTEM', to: '/hesabim/istek-listem', count: favorites.count },
])
</script>

<template>
  <div class="profile">
    <PageTitleBar title="PROFİLİM" />

    <form class="profile__form panel" novalidate @submit.prevent="onSubmit">
      <FormField :id="FIELD_IDS.displayName" v-slot="{ id, invalid, describedby }" label="Ad soyad" :error="errors.displayName" required>
        <BaseInput :id="id" v-model="values.displayName" autocomplete="name" :invalid="invalid" :aria-describedby="describedby" @blur="touch('displayName')" />
      </FormField>
      <FormField v-slot="{ id }" label="E-posta" hint="E-posta adresi değiştirilemez.">
        <BaseInput :id="id" :model-value="auth.user?.email ?? ''" type="email" disabled autocomplete="email" />
      </FormField>
      <FormField :id="FIELD_IDS.phone" v-slot="{ id, invalid, describedby }" label="Cep telefonu" :error="errors.phone">
        <BaseInput :id="id" v-model="values.phone" type="tel" autocomplete="tel" placeholder="05xx xxx xx xx" :invalid="invalid" :aria-describedby="describedby" @blur="touch('phone')" />
      </FormField>
      <p v-if="formError" class="profile__error" role="alert">{{ formError }}</p>
      <div>
        <BaseButton type="submit" :loading="saving" :disabled="!dirty">KAYDET</BaseButton>
      </div>
    </form>

    <ul class="profile__links">
      <li v-for="l in quickLinks" :key="l.to">
        <NuxtLink :to="l.to" class="qlink">
          <span class="qlink__label">{{ l.label }}</span>
          <span v-if="l.count !== null" class="qlink__count">{{ l.count }}</span>
          <BaseIcon name="chevron-right" :size="18" />
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.profile { display: flex; flex-direction: column; gap: 16px; }
.profile__form { display: flex; flex-direction: column; gap: 16px; padding: 20px; max-width: 560px; }
.profile__error { padding: 10px 12px; border: 1px solid var(--c-danger); color: var(--c-danger); font-size: var(--fs-sm); }
.profile__links { display: grid; gap: 10px; }
.qlink { display: flex; align-items: center; gap: 12px; padding: 18px 16px; background: var(--c-surface-1); border: 1px solid var(--c-border); transition: border-color 0.15s var(--ease); }
.qlink:hover { border-color: var(--c-accent); }
.qlink__label { flex: 1; font-size: var(--fs-sm); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.qlink__count { font-size: var(--fs-lg); font-weight: 700; color: var(--c-accent); }
@media (min-width: 768px) { .profile__links { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
