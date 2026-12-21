<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Üye Ol', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const { register } = useAuth()
const toast = useToast()

// values kendi başlatıcısında kullanılamaz (tip döngüsü); getter sonradan bağlanır
let getPassword = (): string => ''

const { values, errors, touch, validate, validateField } = useFormValidation(
  { name: '', email: '', password: '', password2: '' },
  {
    name: [rules.required('Ad soyad girin.'), rules.minLength(3), rules.maxLength(60)],
    email: [rules.required(), rules.email()],
    password: [rules.required('Şifre belirleyin.'), rules.strongPassword()],
    password2: [rules.required('Şifrenizi tekrar girin.'), rules.sameAs(() => getPassword())],
  },
)
getPassword = () => values.password
const FIELD_IDS = { name: 'uye-name', email: 'uye-email', password: 'uye-password', password2: 'uye-password2' } as const

const kvkk = ref(false)
const kvkkError = ref('')
const marketing = ref(false)
const showPassword = ref(false)
const submitting = ref(false)
const formError = ref('')

// şifre değişince tekrar alanı (dokunulduysa) yeniden doğrulansın
watch(() => values.password, () => { if (values.password2) validateField('password2') })
watch(kvkk, (v) => { if (v) kvkkError.value = '' })

async function onSubmit() {
  formError.value = ''
  const fieldsOk = validate()
  kvkkError.value = kvkk.value ? '' : 'Devam etmek için KVKK Aydınlatma Metni\'ni onaylamalısın.'
  if (!fieldsOk || kvkkError.value) {
    await nextTick()
    const first = (Object.keys(FIELD_IDS) as (keyof typeof FIELD_IDS)[]).find(k => errors[k])
    document.getElementById(first ? FIELD_IDS[first] : 'uye-kvkk')?.focus()
    return
  }
  submitting.value = true
  try {
    await register({ name: values.name, email: values.email, password: values.password })
    toast.success('Hesabın oluşturuldu. Hoş geldin!')
    await navigateTo('/hesabim')
  } catch (err) {
    formError.value = authErrorMessage(err)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="onSubmit">
    <h1 class="form__title">ÜYE OL</h1>
    <p class="form__intro">Hesabını oluştur; siparişlerini takip et, adreslerini ve istek listeni sakla.</p>

    <FormField :id="FIELD_IDS.name" v-slot="{ id, invalid, describedby }" label="Ad soyad" :error="errors.name" required>
      <BaseInput :id="id" v-model="values.name" autocomplete="name" :invalid="invalid" :aria-describedby="describedby" @blur="touch('name')" />
    </FormField>

    <FormField :id="FIELD_IDS.email" v-slot="{ id, invalid, describedby }" label="E-posta" :error="errors.email" required>
      <BaseInput :id="id" v-model="values.email" type="email" autocomplete="email" :invalid="invalid" :aria-describedby="describedby" @blur="touch('email')" />
    </FormField>

    <FormField :id="FIELD_IDS.password" v-slot="{ id, invalid, describedby }" label="Şifre" :error="errors.password" hint="En az 8 karakter, harf ve rakam içermeli." required>
      <div class="pw">
        <BaseInput :id="id" v-model="values.password" :type="showPassword ? 'text' : 'password'" autocomplete="new-password" :invalid="invalid" :aria-describedby="describedby" @blur="touch('password')" />
        <button type="button" class="pw__toggle" :aria-pressed="showPassword" @click="showPassword = !showPassword">
          {{ showPassword ? 'GİZLE' : 'GÖSTER' }}
        </button>
      </div>
    </FormField>

    <FormField :id="FIELD_IDS.password2" v-slot="{ id, invalid, describedby }" label="Şifre tekrar" :error="errors.password2" required>
      <BaseInput :id="id" v-model="values.password2" :type="showPassword ? 'text' : 'password'" autocomplete="new-password" :invalid="invalid" :aria-describedby="describedby" @blur="touch('password2')" />
    </FormField>

    <div class="checks">
      <div>
        <BaseCheckbox id="uye-kvkk" v-model="kvkk" :invalid="!!kvkkError">
          <NuxtLink to="/bilgi/kvkk" target="_blank" class="checks__link" @click.stop>KVKK Aydınlatma Metni</NuxtLink>'ni okudum, kabul ediyorum. *
        </BaseCheckbox>
        <p v-if="kvkkError" id="uye-kvkk-msg" class="checks__error" role="alert">{{ kvkkError }}</p>
      </div>
      <BaseCheckbox v-model="marketing">Kampanya ve yeni ürün e-postaları almak istiyorum.</BaseCheckbox>
    </div>

    <p v-if="formError" class="form__error" role="alert">{{ formError }}</p>

    <BaseButton type="submit" block :loading="submitting">ÜYE OL</BaseButton>

    <p class="form__links">Zaten hesabın var mı? <NuxtLink to="/giris"><strong>Giriş yap</strong></NuxtLink></p>
  </form>
</template>

<style scoped>
.form { display: flex; flex-direction: column; gap: 16px; }
.form__title { font-size: var(--fs-xl); font-weight: 700; text-transform: uppercase; letter-spacing: var(--ls-caps); }
.form__intro { font-size: var(--fs-sm); color: var(--c-text-muted); line-height: 1.6; }
.form__error { padding: 10px 12px; border: 1px solid var(--c-danger); color: var(--c-danger); font-size: var(--fs-sm); }
.form__links { font-size: var(--fs-sm); color: var(--c-text-muted); text-align: center; }
.form__links a:hover, .form__links strong { color: var(--c-accent); }
.checks { display: flex; flex-direction: column; gap: 12px; }
.checks__link { color: var(--c-text); text-decoration: underline; }
.checks__link:hover { color: var(--c-accent); }
.checks__error { margin-top: 6px; font-size: var(--fs-sm); color: var(--c-danger); }
.pw { position: relative; display: flex; }
.pw :deep(.input) { padding-right: 84px; }
.pw__toggle {
  position: absolute; top: 0; right: 0; height: 100%; padding: 0 14px;
  background: none; border: 0; border-radius: 0; color: var(--c-text-muted);
  font-size: var(--fs-xs); font-weight: 600; letter-spacing: var(--ls-caps);
}
.pw__toggle:hover { color: var(--c-accent); }
</style>
