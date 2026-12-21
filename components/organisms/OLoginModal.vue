<script setup lang="ts">
const ui = useUiStore()
const { login } = useAuth()
const toast = useToast()

const open = computed({
  get: () => ui.activeModal === 'login',
  set: (v: boolean) => (v ? ui.openModal('login') : ui.closeModal()),
})

const { values, errors, touch, validate, reset } = useFormValidation(
  { email: '', password: '' },
  { email: [rules.required(), rules.email()], password: [rules.required('Şifrenizi girin.')] },
)
const submitting = ref(false)
const formError = ref('')

watch(open, (v) => {
  if (!v) {
    reset()
    formError.value = ''
  }
})

async function onSubmit() {
  formError.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    await login(values.email, values.password)
    toast.success('Hoş geldin! Giriş yapıldı.')
    ui.closeModal()
  } catch (err) {
    formError.value = authErrorMessage(err)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <ModalShell v-model="open" title="GİRİŞ YAP" size="sm">
    <form class="lm" novalidate @submit.prevent="onSubmit">
      <p class="lm__intro">Siparişlerini takip et, adreslerini kaydet, istek listeni hesabında sakla.</p>
      <FormField v-slot="{ id, invalid, describedby }" label="E-posta" :error="errors.email" required>
        <BaseInput :id="id" v-model="values.email" type="email" autocomplete="email" :invalid="invalid" :aria-describedby="describedby" data-autofocus @blur="touch('email')" />
      </FormField>
      <FormField v-slot="{ id, invalid, describedby }" label="Şifre" :error="errors.password" required>
        <BaseInput :id="id" v-model="values.password" type="password" autocomplete="current-password" :invalid="invalid" :aria-describedby="describedby" @blur="touch('password')" />
      </FormField>
      <p v-if="formError" class="lm__error" role="alert">{{ formError }}</p>
      <BaseButton type="submit" block :loading="submitting">GİRİŞ YAP</BaseButton>
      <div class="lm__links">
        <NuxtLink to="/sifremi-unuttum" @click="ui.closeModal()">Şifremi unuttum</NuxtLink>
        <NuxtLink to="/uye-ol" @click="ui.closeModal()">Hesabın yok mu? <strong>Üye ol</strong></NuxtLink>
      </div>
    </form>
  </ModalShell>
</template>

<style scoped>
.lm { display: flex; flex-direction: column; gap: 14px; }
.lm__intro { color: var(--c-text-muted); font-size: var(--fs-sm); }
.lm__error { padding: 10px 12px; border: 1px solid var(--c-danger); color: var(--c-danger); font-size: var(--fs-sm); }
.lm__links { display: flex; justify-content: space-between; gap: 8px; font-size: var(--fs-sm); color: var(--c-text-muted); }
.lm__links a:hover, .lm__links strong { color: var(--c-accent); }
</style>
