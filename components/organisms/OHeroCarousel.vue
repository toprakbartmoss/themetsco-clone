<script setup lang="ts">
import type { Banner } from '~/types'

const props = defineProps<{ banners: Banner[] }>()

const index = ref(0)
const count = computed(() => props.banners.length)
let timer: ReturnType<typeof setInterval> | undefined

function go(i: number) {
  index.value = (i + count.value) % count.value
}
function start() {
  stop()
  timer = setInterval(() => go(index.value + 1), 6000)
}
function stop() {
  clearInterval(timer)
}

// otomatik geçiş yalnız tarayıcıda (SSR çıktısı hep ilk slayt → hidrasyon uyumlu)
onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start()
})
onBeforeUnmount(stop)
</script>

<template>
  <section v-if="count" class="hero" aria-roledescription="carousel" aria-label="Öne çıkanlar" @mouseenter="stop" @mouseleave="start" @focusin="stop">
    <div class="hero__track" :style="{ transform: `translateX(-${index * 100}%)` }">
      <div
        v-for="(b, i) in banners"
        :key="b.id"
        class="hero__slide"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${i + 1} / ${count}`"
        :aria-hidden="i !== index"
      >
        <img :src="b.image" :alt="b.title" class="hero__img" :loading="i === 0 ? 'eager' : 'lazy'" :fetchpriority="i === 0 ? 'high' : 'auto'">
        <div class="hero__content">
          <p class="hero__title">{{ b.title }}</p>
          <p class="hero__sub">{{ b.subtitle }}</p>
          <BaseButton :to="b.ctaHref" icon-end :tabindex="i === index ? 0 : -1">
            {{ b.ctaLabel }}
            <template #icon><BaseIcon name="arrow-right" :size="18" /></template>
          </BaseButton>
        </div>
      </div>
    </div>

    <button class="hero__arrow hero__arrow--prev" type="button" aria-label="Önceki" @click="go(index - 1)"><BaseIcon name="chevron-left" /></button>
    <button class="hero__arrow hero__arrow--next" type="button" aria-label="Sonraki" @click="go(index + 1)"><BaseIcon name="chevron-right" /></button>

    <div class="hero__dots">
      <button
        v-for="(b, i) in banners"
        :key="b.id"
        type="button"
        class="hero__dot"
        :class="{ 'is-active': i === index }"
        :aria-label="`${i + 1}. slayta git`"
        :aria-current="i === index"
        @click="go(i)"
      />
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; border: 1px solid var(--c-border); background: var(--c-surface-3); }
.hero__track { display: flex; transition: transform 0.5s var(--ease); }
.hero__slide { position: relative; flex: 0 0 100%; aspect-ratio: 4 / 5; }
.hero__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hero__content {
  position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 10px;
  padding: 24px 20px 48px; background: linear-gradient(transparent, rgb(0 0 0 / 85%));
}
.hero__title { font-size: clamp(1.75rem, 3.5vw, 3rem); font-weight: 700; line-height: 1.05; text-transform: uppercase; }
.hero__sub { color: var(--c-text); font-size: 0.9rem; }
.hero__arrow {
  position: absolute; top: 50%; translate: 0 -50%; display: none; place-items: center; width: 40px; height: 40px;
  background: var(--c-bg); border: 1px solid var(--c-border); color: var(--c-text);
}
.hero__arrow:hover { color: var(--c-accent); border-color: var(--c-accent); }
.hero__arrow--prev { left: 12px; }
.hero__arrow--next { right: 12px; }
.hero__dots { position: absolute; left: 0; right: 0; bottom: 16px; display: flex; justify-content: center; gap: 6px; }
.hero__dot { width: 22px; height: 4px; padding: 0; border: 0; background: var(--c-border-strong); }
.hero__dot.is-active { width: 40px; background: var(--c-accent); }

@media (min-width: 768px) {
  .hero__slide { aspect-ratio: 5 / 2; }
  /* hedef: içerik soldan ~%6, alttan 55px; altta yumuşak karartma */
  .hero__content { padding: 60px 6% 55px; background: linear-gradient(transparent, rgb(0 0 0 / 70%)); }
  .hero__arrow { display: grid; }
}
@media (prefers-reduced-motion: reduce) { .hero__track { transition: none; } }
</style>
