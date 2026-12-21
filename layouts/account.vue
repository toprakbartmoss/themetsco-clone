<template>
  <div class="acc-layout">
    <TheHeader />
    <div class="acc container">
      <OAccountSidebar class="acc__side" />
      <main id="main" class="acc__main"><slot /></main>
    </div>
    <TheFooter />
    <ClientOnly>
      <OMobileMenu />
      <OMiniCartDrawer />
      <OSearchOverlay />
      <OQuickViewModal />
      <OAddressFormModal />
      <OToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.acc-layout { display: flex; flex-direction: column; min-height: 100vh; }
.acc { display: grid; gap: 16px; padding-top: 16px; flex: 1; align-content: start; }
.acc__main { min-width: 0; }
@media (min-width: 1200px) {
  .acc { grid-template-columns: 280px minmax(0, 1fr); align-items: start; }
  .acc__side { position: sticky; top: calc(var(--header-h) + 16px); }
}
</style>
