<script setup lang="ts">
definePageMeta({ layout: 'auth' })
useHead({ title: 'Yönetim Girişi', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const route = useRoute()
const auth = useAuthStore()
const admin = useAdminStore()
const { logout } = useAuth()

const state = ref<'checking' | 'form' | 'not-admin'>('checking')
const target = computed(() => {
  const r = safeRedirect(route.query.redirect, '/admin')
  // giriş sayfasının kendisine geri dönmesin
  return r.startsWith('/admin/giris') ? '/admin' : r
})

/** oturum varsa: admin ise panele geç, değilse durumu göster */
async function resolve() {
  await auth.whenReady()
  if (!auth.isLoggedIn) {
    state.value = 'form'
    return
  }
  if (await admin.checkAdmin()) await navigateTo(target.value, { replace: true })
  else state.value = 'not-admin'
}
onMounted(resolve)

async function switchAccount() {
  await logout(null)
  state.value = 'form'
}
</script>

<template>
  <div v-if="state === 'checking'" class="ag__center"><BaseSpinner /></div>

  <div v-else-if="state === 'not-admin'" class="ag">
    <h1 class="ag__title"><BaseIcon name="shield" :size="22" /> YÖNETİM GİRİŞİ</h1>
    <p class="ag__notice" role="alert">
      <strong>{{ auth.user?.email }}</strong> hesabının yönetim yetkisi yok.
    </p>
    <BaseButton block @click="switchAccount">ÇIKIŞ YAP VE ADMİN HESABIYLA GİR</BaseButton>
    <NuxtLink to="/" class="ag__back">← Mağazaya dön</NuxtLink>
  </div>

  <OLoginForm
    v-else
    title="YÖNETİM GİRİŞİ"
    intro="Sipariş yönetim paneline yalnızca yetkili hesaplar girebilir."
    id-prefix="admin-giris"
    @success="resolve"
  >
    <template #links>
      <NuxtLink to="/">← Mağazaya dön</NuxtLink>
    </template>
  </OLoginForm>
</template>

<style scoped>
.ag { display: flex; flex-direction: column; gap: 16px; }
.ag__center { display: grid; place-items: center; min-height: 200px; }
.ag__title { display: flex; align-items: center; gap: 10px; font-size: var(--fs-xl); letter-spacing: var(--ls-caps); }
.ag__notice { padding: 12px 14px; border: 1px solid var(--c-danger); color: var(--c-text); font-size: var(--fs-sm); line-height: 1.5; }
.ag__back { font-size: var(--fs-sm); color: var(--c-text-muted); }
.ag__back:hover { color: var(--c-accent); }
</style>
