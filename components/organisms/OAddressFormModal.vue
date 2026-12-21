<script setup lang="ts">
import type { AddressInput } from '~/types'

const ui = useUiStore()
const addresses = useAddressesStore()
const checkout = useCheckoutStore()
const toast = useToast()

const CITIES = ['Adana', 'Ankara', 'Antalya', 'Bursa', 'Diyarbakır', 'Eskişehir', 'Gaziantep', 'İstanbul', 'İzmir', 'Kayseri', 'Kocaeli', 'Konya', 'Mersin', 'Muğla', 'Samsun', 'Trabzon']
const cityOptions = CITIES.map(c => ({ value: c, label: c }))

const open = computed({
  get: () => ui.activeModal === 'address',
  set: (v: boolean) => (v ? ui.openModal('address') : ui.closeModal()),
})
const editing = computed(() => ui.editingAddress)

const { values, errors, touch, validate, reset } = useFormValidation(
  { title: '', fullName: '', phone: '', city: '', district: '', line: '', postalCode: '' },
  {
    title: [rules.required('Adres başlığı girin (ör. Ev, İş).'), rules.maxLength(30)],
    fullName: [rules.required('Ad soyad girin.'), rules.minLength(3)],
    phone: [rules.required(), rules.phoneTR()],
    city: [rules.required('İl seçin.')],
    district: [rules.required('İlçe girin.')],
    line: [rules.required('Açık adres girin.'), rules.minLength(10)],
    postalCode: [rules.required(), rules.postalCode()],
  },
)
const isDefault = ref(false)
const saving = ref(false)

watch(open, (v) => {
  if (!v) return
  const a = editing.value
  reset(a ? { title: a.title, fullName: a.fullName, phone: a.phone, city: a.city, district: a.district, line: a.line, postalCode: a.postalCode } : {})
  isDefault.value = a?.isDefault ?? false
})

async function onSubmit() {
  if (!validate()) return
  saving.value = true
  const input: AddressInput = { ...values, isDefault: isDefault.value }
  try {
    if (editing.value) {
      await addresses.update(editing.value.id, input)
      toast.success('Adres güncellendi.')
    } else {
      const created = await addresses.add(input)
      // ödeme adımında yeni eklenen adres otomatik seçilsin
      if (useRoute().path.startsWith('/odeme')) checkout.setAddress(created)
      toast.success('Adres kaydedildi.')
    }
    ui.closeModal()
  } catch {
    toast.error('Adres kaydedilemedi. Lütfen tekrar deneyin.')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <ModalShell v-model="open" :title="editing ? 'ADRESİ DÜZENLE' : 'YENİ ADRES EKLE'" size="md">
    <form id="address-form" class="af" novalidate @submit.prevent="onSubmit">
      <FormField v-slot="{ id, invalid, describedby }" label="Adres başlığı" :error="errors.title" required>
        <BaseInput :id="id" v-model="values.title" placeholder="Ev, İş…" :invalid="invalid" :aria-describedby="describedby" data-autofocus @blur="touch('title')" />
      </FormField>
      <div class="af__row">
        <FormField v-slot="{ id, invalid, describedby }" label="Ad soyad" :error="errors.fullName" required>
          <BaseInput :id="id" v-model="values.fullName" autocomplete="name" :invalid="invalid" :aria-describedby="describedby" @blur="touch('fullName')" />
        </FormField>
        <FormField v-slot="{ id, invalid, describedby }" label="Cep telefonu" :error="errors.phone" required>
          <BaseInput :id="id" v-model="values.phone" type="tel" autocomplete="tel" placeholder="05xx xxx xx xx" :invalid="invalid" :aria-describedby="describedby" @blur="touch('phone')" />
        </FormField>
      </div>
      <div class="af__row">
        <FormField v-slot="{ id, invalid, describedby }" label="İl" :error="errors.city" required>
          <BaseSelect :id="id" v-model="values.city" :options="cityOptions" placeholder="İl seçin" :invalid="invalid" :aria-describedby="describedby" @blur="touch('city')" />
        </FormField>
        <FormField v-slot="{ id, invalid, describedby }" label="İlçe" :error="errors.district" required>
          <BaseInput :id="id" v-model="values.district" :invalid="invalid" :aria-describedby="describedby" @blur="touch('district')" />
        </FormField>
      </div>
      <FormField v-slot="{ id, invalid, describedby }" label="Açık adres" :error="errors.line" required>
        <BaseTextarea :id="id" v-model="values.line" :rows="3" autocomplete="street-address" :invalid="invalid" :aria-describedby="describedby" @blur="touch('line')" />
      </FormField>
      <FormField v-slot="{ id, invalid, describedby }" label="Posta kodu" :error="errors.postalCode" required>
        <BaseInput :id="id" v-model="values.postalCode" inputmode="numeric" maxlength="5" autocomplete="postal-code" :invalid="invalid" :aria-describedby="describedby" @blur="touch('postalCode')" />
      </FormField>
      <BaseCheckbox v-model="isDefault">Varsayılan adresim olsun</BaseCheckbox>
    </form>
    <template #footer>
      <BaseButton variant="secondary" @click="ui.closeModal()">VAZGEÇ</BaseButton>
      <BaseButton type="submit" form="address-form" :loading="saving">KAYDET</BaseButton>
    </template>
  </ModalShell>
</template>

<style scoped>
.af { display: flex; flex-direction: column; gap: 14px; }
.af__row { display: grid; gap: 14px; }
@media (min-width: 768px) { .af__row { grid-template-columns: 1fr 1fr; } }
</style>
