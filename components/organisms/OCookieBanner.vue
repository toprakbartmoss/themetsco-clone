<script setup lang="ts">
type Consent = 'all' | 'necessary'
const KEY = 'tmt-cookie-consent'

const visible = ref(false)

onMounted(() => {
  try {
    visible.value = !localStorage.getItem(KEY)
  } catch {
    visible.value = true
  }
})

function choose(value: Consent) {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    // depolama kapalıysa yalnız bu oturum için gizle
  }
  visible.value = false
}
</script>

<template>
  <Transition name="cookie">
    <div v-if="visible" class="cookie" role="dialog" aria-label="Çerez tercihleri">
      <p class="cookie__text">
        Sana uygun ürünleri gösterebilmek ve siteyi geliştirmek için çerez kullanıyoruz. Tercihini istediğin zaman değiştirebilirsin.
        <NuxtLink to="/bilgi/cerez-politikasi" class="cookie__link">Çerez Politikası</NuxtLink>
      </p>
      <div class="cookie__actions">
        <BaseButton variant="secondary" size="sm" @click="choose('necessary')">REDDET</BaseButton>
        <BaseButton size="sm" @click="choose('all')">KABUL ET</BaseButton>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.cookie {
  position: fixed; z-index: var(--z-drawer); left: 0; right: 0; bottom: 0;
  display: flex; flex-direction: column; gap: 12px; padding: 16px var(--gutter);
  background: var(--c-surface-1); border-top: 1px solid var(--c-border);
}
.cookie__text { font-size: var(--fs-sm); color: var(--c-text-muted); }
.cookie__link { color: var(--c-text); text-decoration: underline; }
.cookie__actions { display: flex; gap: 8px; }
.cookie__actions > * { flex: 1; }
.cookie-enter-active, .cookie-leave-active { transition: transform 0.25s var(--ease); }
.cookie-enter-from, .cookie-leave-to { transform: translateY(100%); }
@media (min-width: 768px) {
  .cookie { flex-direction: row; align-items: center; justify-content: space-between; }
  .cookie__actions > * { flex: none; min-width: 140px; }
}
</style>
