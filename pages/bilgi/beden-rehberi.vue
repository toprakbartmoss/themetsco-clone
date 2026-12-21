<script setup lang="ts">
import type { InfoPage, ProductTypeSlug, SizeChart } from '~/types'
import type { FitPreference } from '~/utils/sizeRecommender'

definePageMeta({ layout: 'info' })

const api = useApi()
const { data, pending, error, refresh } = await useAsyncData('bilgi-beden-rehberi', () => api.get<InfoPage>('/pages/beden-rehberi'))
const { data: chartData } = await useAsyncData('bilgi-size-charts', () => api.get<SizeChart[]>('/size-charts'))
const page = computed(() => data.value?.data)
const charts = computed(() => chartData.value?.data ?? [])

usePageSeo(() => ({ title: page.value?.title ?? 'Beden Rehberi', description: page.value?.description ?? 'Ürün türüne göre beden tabloları ve beden önerici.' }))

const typeOptions = [
  { value: 'oversize-tshirt', label: 'Tişört' },
  { value: 'oversize-hoodie', label: 'Hoodie' },
  { value: 'sweatpant-jogger', label: 'Eşofman' },
  { value: 'short', label: 'Şort' },
]
const fitOptions = [
  { value: 'oversize', label: 'Rahat oversize' },
  { value: 'slim', label: 'Daha dar' },
]

const selectedType = ref<string>('oversize-tshirt')
const chart = computed(() => charts.value.find(c => c.type === (selectedType.value as ProductTypeSlug)))
const isBottom = computed(() => selectedType.value === 'sweatpant-jogger' || selectedType.value === 'short')
const columns = computed(() => (isBottom.value
  ? { chest: 'Bel (cm)', length: 'Boy (cm)', sleeve: 'Paça (cm)' }
  : { chest: 'Göğüs (cm)', length: 'Boy (cm)', sleeve: 'Kol (cm)' }))

const height = ref('')
const weight = ref('')
const fit = ref<string>('oversize')
const touched = computed(() => height.value !== '' || weight.value !== '')
const result = computed(() => recommendSize(Number(height.value), Number(weight.value), fit.value as FitPreference))
</script>

<template>
  <OInfoArticle :page="page" :pending="pending" :error="!!error" fallback-title="Beden Rehberi" @retry="refresh()">
    <template #after>
      <div class="tools">
        <section class="box" aria-labelledby="chart-title">
          <h2 id="chart-title" class="box__title"><SectionMarker />Beden tablosu</h2>
          <FormField label="Ürün türü">
            <template #default="{ id }"><BaseSelect :id="id" v-model="selectedType" :options="typeOptions" /></template>
          </FormField>
          <div v-if="chart" class="table-wrap">
            <table class="table">
              <caption class="sr-only">Ölçüler santimetre cinsindendir</caption>
              <thead><tr><th scope="col">Beden</th><th scope="col">{{ columns.chest }}</th><th scope="col">{{ columns.length }}</th><th scope="col">{{ columns.sleeve }}</th></tr></thead>
              <tbody>
                <tr v-for="r in chart.rows" :key="r.size">
                  <th scope="row">{{ r.size }}</th><td>{{ r.chest }}</td><td>{{ r.length }}</td><td>{{ r.sleeve }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p v-else class="box__hint">Beden tablosu yüklenemedi.</p>
        </section>

        <section class="box" aria-labelledby="rec-title">
          <h2 id="rec-title" class="box__title"><SectionMarker />Beden önerici</h2>
          <div class="form">
            <FormField label="Boy (cm)">
              <template #default="{ id, invalid }"><BaseInput :id="id" v-model="height" type="number" placeholder="175" :invalid="invalid" /></template>
            </FormField>
            <FormField label="Kilo (kg)">
              <template #default="{ id, invalid }"><BaseInput :id="id" v-model="weight" type="number" placeholder="70" :invalid="invalid" /></template>
            </FormField>
            <FormField label="Kalıp tercihi">
              <template #default="{ id }"><BaseSelect :id="id" v-model="fit" :options="fitOptions" /></template>
            </FormField>
          </div>
          <div class="result" aria-live="polite">
            <template v-if="result">
              <p class="result__label">Önerilen beden</p>
              <p class="result__size">{{ result.size }}</p>
              <p class="result__text">{{ result.explanation }}</p>
            </template>
            <p v-else-if="touched && height !== '' && weight !== ''" class="box__hint">Boy 140–220 cm, kilo 35–200 kg arasında olmalı.</p>
            <p v-else class="box__hint">Boy ve kilonu gir, sana uygun bedeni önerelim.</p>
          </div>
        </section>
      </div>
    </template>
  </OInfoArticle>
</template>

<style scoped>
.tools { display: grid; gap: 16px; }
.box { display: flex; flex-direction: column; gap: 14px; padding: 16px; background: var(--c-surface-2); border: 1px solid var(--c-border); }
.box__title { display: flex; align-items: center; gap: 10px; font-size: var(--fs-md); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.box__hint { font-size: var(--fs-sm); color: var(--c-text-muted); }
.table-wrap { overflow-x: auto; }
.table { width: 100%; border-collapse: collapse; font-size: var(--fs-sm); }
.table th, .table td { padding: 10px 12px; text-align: left; border-bottom: 1px solid var(--c-border); }
.table thead th { font-size: var(--fs-xs); text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-text-muted); }
.table tbody th { color: var(--c-accent); font-weight: 700; }
.form { display: grid; gap: 12px; }
.result { padding: 16px; background: var(--c-surface-1); border: 1px solid var(--c-border); }
.result__label { font-size: var(--fs-xs); text-transform: uppercase; letter-spacing: var(--ls-caps); color: var(--c-text-muted); }
.result__size { font-size: var(--fs-2xl); font-weight: 700; color: var(--c-accent); line-height: 1.2; }
.result__text { margin-top: 6px; font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.6; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (min-width: 1200px) { .tools { grid-template-columns: 1fr 1fr; align-items: start; } }
</style>
