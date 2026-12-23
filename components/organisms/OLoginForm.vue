<script setup lang="ts">
/**
 * E-posta/şifre giriş formu: doğrulama, şifre göster/gizle, Firebase hata mesajları.
 * Mağaza girişi (/giris) ve yönetim girişi (/admin/giris) kullanır; girişten sonra ne olacağına sayfa karar verir.
 */
const props = withDefaults(defineProps<{ title?: string; intro?: string; idPrefix?: string }>(), {
  title: 'GİRİŞ YAP', intro: undefined, idPrefix: 'giris',
})
const emit = defineEmits<{ success: [] }>()

const { login } = useAuth()

const { values, errors, touch, validate } = useFormValidation(
  { email: '', password: '' },
  { email: [rules.required(), rules.email()], password: [rules.required('Şifrenizi girin.')] },
)
const FIELD_IDS = { email: `${props.idPrefix}-email`, password: `${props.idPrefix}-password` }
const showPassword = ref(false)
const submitting = ref(false)
const formError = ref('')

async function focusFirstInvalid() {
  await nextTick()
  const first = (Object.keys(FIELD_IDS) as (keyof typeof FIELD_IDS)[]).find(k => errors[k])
  if (first) document.getElementById(FIELD_IDS[first])?.focus()
}

async function onSubmit() {
  formError.value = ''
  if (!validate()) return focusFirstInvalid()
  submitting.value = true
  try {
    await login(values.email, values.password)
    emit('success')
  } catch (err) {
    formError.value = authErrorMessage(err)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="onSubmit">
    <h1 class="form__title">{{ title }}</h1>
    <p v-if="intro" class="form__intro">{{ intro }}</p>

    <FormField :id="FIELD_IDS.email" v-slot="{ id, invalid, describedby }" label="E-posta" :error="errors.email" required>
      <BaseInput :id="id" v-model="values.email" type="email" autocomplete="email" :invalid="invalid" :aria-describedby="describedby" @blur="touch('email')" />
    </FormField>

    <FormField :id="FIELD_IDS.password" v-slot="{ id, invalid, describedby }" label="Şifre" :error="errors.password" required>
      <div class="pw">
        <BaseInput :id="id" v-model="values.password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" :invalid="invalid" :aria-describedby="describedby" @blur="touch('password')" />
        <button type="button" class="pw__toggle" :aria-pressed="showPassword" @click="showPassword = !showPassword">
          {{ showPassword ? 'GİZLE' : 'GÖSTER' }}
        </button>
      </div>
    </FormField>

    <p v-if="formError" class="form__error" role="alert">{{ formError }}</p>

    <BaseButton type="submit" block :loading="submitting">GİRİŞ YAP</BaseButton>

    <div v-if="$slots.links" class="form__links"><slot name="links" /></div>
  </form>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: 16px; }
.form__title { font-size: var(--fs-xl); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.form__intro { font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.6; }
.form__error { padding: 10px 12px; border: 1px solid var(--c-danger); color: var(--c-danger); font-size: var(--fs-sm); }
.form__links { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; font-size: var(--fs-sm); color: var(--c-text-muted); }
/* bağlantılar sayfadan slot ile gelir */
.form__links :slotted(a:hover), .form__links :slotted(strong) { color: var(--c-accent); }
.pw { position: relative; display: flex; }
.pw :deep(.input) { padding-right: 84px; }
.pw__toggle {
  position: absolute; top: 0; right: 0; height: 100%; padding: 0 14px;
  background: none; border: 0; border-radius: 0; color: var(--c-text-muted);
  font-size: var(--fs-xs); font-weight: 600; letter-spacing: var(--ls-caps);
}
.pw__toggle:hover { color: var(--c-accent); }
</style>
