<template>
  <div class="layout">
    <a href="#main" class="skip-link">İçeriğe geç</a>
    <TheHeader />
    <main id="main" class="layout__main">
      <slot />
    </main>
    <TheFooter />

    <ClientOnly>
      <OMobileMenu />
      <OMiniCartDrawer />
      <OSearchOverlay />
      <OLoginModal />
      <OQuickViewModal />
      <OSizeChartModal />
      <OToastContainer />
      <OCookieBanner />
    </ClientOnly>
  </div>
</template>

<style scoped>
.layout { display: flex; flex-direction: column; min-height: 100vh; }
.layout__main { flex: 1; padding-top: 16px; }
.skip-link { position: absolute; left: -999px; top: 8px; z-index: 200; padding: 8px 12px; background: var(--c-accent); color: var(--c-on-accent); }
.skip-link:focus { left: 8px; }
</style>
