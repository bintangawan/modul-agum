<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getErrorMessage } from '../services/api'
import { userService } from '../services/userService'

const router = useRouter()
const form = reactive({ name: '', email: '', password: '' })
const saving = ref(false)
const error = ref('')

async function submit() {
  if (saving.value) return
  error.value = ''
  const name = form.name.trim()
  const email = form.email.trim()
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      form.password.length < 8 || new TextEncoder().encode(form.password).length > 72) {
    error.value = 'Isi nama, surel yang valid, dan kata sandi minimal 8 karakter serta maksimal 72 byte.'
    return
  }
  saving.value = true
  try {
    await userService.create({ name, email, password: form.password })
    await router.push('/users')
  } catch (failure) {
    error.value = getErrorMessage(failure)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section>
    <RouterLink class="back" to="/users">← Daftar pengguna</RouterLink>
    <div class="heading"><div><h1>Tambah pengguna</h1><p>Isi data untuk mendaftarkan pengguna baru.</p></div></div>
    <form class="panel form-panel" novalidate @submit.prevent="submit">
      <label>Nama <input v-model="form.name" maxlength="255" autocomplete="name" required></label>
      <label>Surel <input v-model="form.email" type="email" maxlength="255" autocomplete="email" required></label>
      <label>Kata sandi <input v-model="form.password" type="password" autocomplete="new-password" required></label>
      <p class="hint">Gunakan minimal 8 karakter.</p>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="actions"><button :disabled="saving">{{ saving ? 'Menyimpan…' : 'Simpan pengguna' }}</button><RouterLink to="/users">Batal</RouterLink></div>
    </form>
  </section>
</template>
