<script setup lang="ts">
const { user, logout } = useAuth()
const admin = useAdminStore()
// yönetim bağlantısı yalnız admin hesaplarında görünür (asıl yetki Firestore kurallarında)
watch(() => user.value?.uid, (uid) => {
  if (uid) admin.checkAdmin().catch(() => {})
}, { immediate: true })

const links = [
  { label: 'PROFİLİM', to: '/hesabim', icon: 'user' as const, exact: true },
  { label: 'SİPARİŞLERİM', to: '/hesabim/siparislerim', icon: 'package' as const, exact: false },
  { label: 'ADRESLERİM', to: '/hesabim/adreslerim', icon: 'map-pin' as const, exact: false },
  { label: 'İSTEK LİSTEM', to: '/hesabim/istek-listem', icon: 'heart' as const, exact: false },
  { label: 'YORUMLARIM', to: '/hesabim/yorumlarim', icon: 'star' as const, exact: false },
]
</script>

<template>
  <aside class="side panel" aria-label="Hesap menüsü">
    <div v-if="user" class="side__user">
      <span class="side__avatar" aria-hidden="true">{{ user.displayName.charAt(0).toUpperCase() || '?' }}</span>
      <div>
        <p class="side__name">{{ user.displayName || 'Müşteri' }}</p>
        <p class="side__email">{{ user.email }}</p>
      </div>
    </div>
    <nav class="side__nav">
      <NuxtLink
        v-for="l in links"
        :key="l.to"
        :to="l.to"
        class="side__link"
        :exact-active-class="l.exact ? 'is-active' : undefined"
        :active-class="l.exact ? undefined : 'is-active'"
      >
        <BaseIcon :name="l.icon" :size="18" /> {{ l.label }}
      </NuxtLink>
      <NuxtLink v-if="user && admin.isAdmin" to="/yonetim" class="side__link side__admin" active-class="is-active">
        <BaseIcon name="shield" :size="18" /> YÖNETİM
      </NuxtLink>
      <button v-if="user" type="button" class="side__link side__logout" @click="logout">
        <BaseIcon name="log-out" :size="18" /> ÇIKIŞ YAP
      </button>
    </nav>
  </aside>
</template>

<style scoped>
.side { padding: 8px; }
.side__user { display: flex; align-items: center; gap: 12px; padding: 12px; border-bottom: 1px solid var(--c-border); margin-bottom: 8px; }
.side__avatar { display: grid; place-items: center; width: 42px; height: 42px; background: var(--c-accent); color: var(--c-on-accent); font-weight: 700; font-size: var(--fs-lg); }
.side__name { font-weight: 700; }
.side__email { font-size: var(--fs-xs); color: var(--c-text-muted); word-break: break-all; }
.side__nav { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; }
.side__link {
  display: flex; align-items: center; gap: 10px; flex-shrink: 0; padding: 10px 12px;
  font-size: var(--fs-sm); font-weight: 600; letter-spacing: var(--ls-caps); white-space: nowrap;
  background: none; border: 1px solid var(--c-border); color: var(--c-text-muted); text-align: left;
}
.side__link:hover { color: var(--c-text); }
.side__link.is-active { color: var(--c-on-accent); background: var(--c-accent); border-color: var(--c-accent); }
.side__logout:hover { color: var(--c-danger); }
.side__admin { color: var(--c-accent); border-color: var(--c-accent); }
@media (min-width: 1200px) {
  .side__nav { flex-direction: column; overflow: visible; }
  .side__link { border-color: transparent; }
}
</style>
