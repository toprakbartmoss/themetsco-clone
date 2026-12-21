<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Şifremi Unuttum', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const { resetPassword } = useAuth()

const { values, errors, touch, validate } = useFormValidation(
  { email: '' },
  { email: [rules.required(), rules.email()] },
)
const submitting = ref(false)
const formError = ref('')
const sent = ref(false)

async function onSubmit() {
  formError.value = ''
  if (!validate()) {
    await nextTick()
    document.getElementById('sifre-email')?.focus()
    return
  }
  submitting.value = true
  try {
    await resetPassword(values.email)
    sent.value = true
  } catch (err) {
    // hesabın var olup olmadığını belli etme: user-not-found da başarı sayılır
    const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : ''
    if (code === 'auth/user-not-found') sent.value = true
    else formError.value = authErrorMessage(err)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div v-if="sent" class="form" role="status">
    <h1 class="form__title">E-POSTANI KONTROL ET</h1>
    <p class="form__intro">
      Bu adresle kayıtlı bir hesap varsa şifre sıfırlama bağlantısı gönderildi. Birkaç dakika içinde gelmezse gereksiz (spam) klasörüne bak.
    </p>
    <BaseButton to="/giris" block>GİRİŞ SAYFASINA DÖN</BaseButton>
  </div>

  <form v-else class="form" novalidate @submit.prevent="onSubmit">
    <h1 class="form__title">ŞİFREMİ UNUTTUM</h1>
    <p class="form__intro">E-posta adresini yaz, şifreni sıfırlaman için bir bağlantı gönderelim.</p>

    <FormField id="sifre-email" v-slot="{ id, invalid, describedby }" label="E-posta" :error="errors.email" required>
      <BaseInput :id="id" v-model="values.email" type="email" autocomplete="email" :invalid="invalid" :aria-describedby="describedby" @blur="touch('email')" />
    </FormField>

    <p v-if="formError" class="form__error" role="alert">{{ formError }}</p>

    <BaseButton type="submit" block :loading="submitting">BAĞLANTI GÖNDER</BaseButton>

    <p class="form__links"><NuxtLink to="/giris">← Giriş yap</NuxtLink></p>
  </form>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: 16px; }
.form__title { font-size: var(--fs-xl); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.form__intro { font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.6; }
.form__error { padding: 10px 12px; border: 1px solid var(--c-danger); color: var(--c-danger); font-size: var(--fs-sm); }
.form__links { font-size: var(--fs-sm); color: var(--c-text-muted); }
.form__links a:hover { color: var(--c-accent); }
</style>
