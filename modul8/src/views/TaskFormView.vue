<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getErrorMessage } from '../services/api'
import { taskService } from '../services/taskService'
import { userService } from '../services/userService'

const route = useRoute()
const router = useRouter()
const editing = computed(() => Boolean(route.params.id))
const users = ref([])
const form = reactive({ title: '', userId: '', done: false })
const loading = ref(true)
const saving = ref(false)
const loadError = ref('')
const error = ref('')

watch([() => route.params.id, () => route.query.userId], async ([id, owner], previous, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  loading.value = true
  loadError.value = ''
  error.value = ''
  try {
    if (id) {
      const task = await taskService.detail(id)
      if (active) Object.assign(form, { title: task.title, userId: task.userId, done: task.done })
    } else {
      const people = await userService.list()
      if (active) {
        users.value = people
        Object.assign(form, { title: '', userId: people.some(user => user.id === owner) ? owner : '', done: false })
      }
    }
  } catch (failure) {
    if (active) loadError.value = getErrorMessage(failure)
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })

async function submit() {
  if (saving.value) return
  const title = form.title.trim()
  error.value = ''
  if (!title || title.length > 120) {
    error.value = 'Judul wajib diisi dan maksimal 120 karakter.'
    return
  }
  if (!editing.value && !form.userId) {
    error.value = 'Pilih pemilik tugas.'
    return
  }
  saving.value = true
  try {
    if (editing.value) await taskService.update(route.params.id, { title, done: form.done })
    else await taskService.create({ title, userId: form.userId })
    await router.push('/tasks')
  } catch (failure) {
    error.value = getErrorMessage(failure)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section>
    <RouterLink class="back" to="/tasks">← Daftar tugas</RouterLink>
    <div class="heading">
      <div><h1>{{ editing ? 'Edit tugas' : 'Tambah tugas' }}</h1><p>{{ editing ? 'Perbarui judul dan status tugas.' : 'Tentukan judul dan pemilik tugas.' }}</p></div>
    </div>
    <p v-if="loading" class="panel state" role="status">Memuat formulir…</p>
    <p v-else-if="loadError" class="panel state error" role="alert">{{ loadError }}</p>
    <form v-else class="panel form-panel" novalidate @submit.prevent="submit">
      <label>Judul tugas <input v-model="form.title" maxlength="120" required></label>
      <label v-if="!editing">Pemilik tugas
        <select v-model="form.userId" required>
          <option disabled value="">Pilih pengguna</option>
          <option v-for="user in users" :key="user.id" :value="user.id">{{ user.name }}</option>
        </select>
      </label>
      <label v-else class="checkbox"><input v-model="form.done" type="checkbox"> Selesai</label>
      <p v-if="!editing && !users.length" class="hint"><RouterLink to="/users/new">Tambah pengguna</RouterLink> untuk membuat tugas.</p>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="actions"><button :disabled="saving || (!editing && !users.length)">{{ saving ? 'Menyimpan…' : 'Simpan tugas' }}</button><RouterLink to="/tasks">Batal</RouterLink></div>
    </form>
  </section>
</template>
