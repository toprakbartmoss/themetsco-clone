<template>
  <div class="auth">
    <header class="auth__head">
      <BaseLogo />
    </header>
    <main class="auth__main">
      <div class="auth__card">
        <slot />
      </div>
      <slot name="below" />
    </main>
    <footer class="auth__foot">
      <NuxtLink to="/">← Alışverişe dön</NuxtLink>
      <NuxtLink to="/bilgi/kvkk">KVKK Aydınlatma Metni</NuxtLink>
    </footer>
    <ClientOnly><OToastContainer /></ClientOnly>
  </div>
</template>

<style scoped>
.auth { display: flex; flex-direction: column; align-items: center; min-height: 100vh; padding: 24px var(--gutter); }
.auth__head { padding-block: 16px 32px; }
.auth__main { width: 100%; max-width: 460px; flex: 1; }
.auth__card { padding: 28px 24px; background: var(--c-surface-1); border: 1px solid var(--c-border); }
.auth__foot { display: flex; gap: 24px; padding-top: 32px; font-size: var(--fs-sm); color: var(--c-text-muted); }
.auth__foot a:hover { color: var(--c-accent); }
</style>
