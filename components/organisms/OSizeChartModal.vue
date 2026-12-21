<script setup lang="ts">
import type { SizeChart } from '~/types'

const ui = useUiStore()
const { get } = useApi()
const charts = ref<SizeChart[]>([])

const open = computed({
  get: () => ui.activeModal === 'size-chart',
  set: (v: boolean) => (v ? ui.openModal('size-chart') : ui.closeModal()),
})

watch(open, async (v) => {
  if (v && !charts.value.length) charts.value = (await get<SizeChart[]>('/size-charts')).data
})

const chart = computed(() => charts.value.find(c => c.type === ui.sizeChartType))
const isBottom = computed(() => ui.sizeChartType === 'sweatpant-jogger' || ui.sizeChartType === 'short')
const headers = computed(() => (isBottom.value ? ['BEL', 'BOY', 'PAÇA'] : ['GÖĞÜS', 'BOY', 'KOL']))
</script>

<template>
  <ModalShell v-model="open" title="BEDEN TABLOSU" size="md">
    <BaseSpinner v-if="!chart" />
    <template v-else>
      <table class="sc">
        <thead>
          <tr><th>BEDEN</th><th v-for="h in headers" :key="h">{{ h }} (cm)</th></tr>
        </thead>
        <tbody>
          <tr v-for="r in chart.rows" :key="r.size">
            <th scope="row">{{ r.size }}</th><td>{{ r.chest }}</td><td>{{ r.length }}</td><td>{{ r.sleeve }}</td>
          </tr>
        </tbody>
      </table>
      <p class="sc__note">Ölçüler ürün düz zemine serilerek alınmıştır; ±1–2 cm fark olabilir. Oversize kalıp için normal bedeninizi seçin.</p>
      <NuxtLink to="/bilgi/beden-rehberi" class="sc__link" @click="ui.closeModal()">Beden önericiyi dene →</NuxtLink>
    </template>
  </ModalShell>
</template>

<style scoped>
.sc { width: 100%; border-collapse: collapse; font-size: var(--fs-sm); text-align: center; }
.sc th, .sc td { padding: 10px; border: 1px solid var(--c-border); }
.sc thead th { background: var(--c-surface-2); font-size: var(--fs-xs); letter-spacing: var(--ls-caps); }
.sc tbody th { color: var(--c-accent); }
.sc__note { margin-top: 12px; font-size: var(--fs-xs); color: var(--c-text-muted); }
.sc__link { display: inline-block; margin-top: 10px; font-size: var(--fs-sm); color: var(--c-accent); }
</style>
