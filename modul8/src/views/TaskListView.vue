<script setup>
import { computed, onMounted, ref } from 'vue'
import { getErrorMessage } from '../services/api'
import { taskService } from '../services/taskService'
import { userService } from '../services/userService'

const users = ref([])
const tasks = ref([])
const filter = ref('')
const loading = ref(true)
const deleting = ref(false)
const candidate = ref(null)
const error = ref('')
const feedback = ref('')
const ownerName = computed(() => Object.fromEntries(users.value.map(user => [user.id, user.name])))
let loadId = 0

async function loadTasks() {
  const request = ++loadId
  loading.value = true
  error.value = ''
  try {
    const result = await taskService.list(filter.value)
    if (request === loadId) tasks.value = result
  } catch (failure) {
    if (request === loadId) {
      tasks.value = []
      error.value = getErrorMessage(failure)
    }
  } finally {
    if (request === loadId) loading.value = false
  }
}

onMounted(async () => {
  try {
    users.value = await userService.list()
  } catch (failure) {
    error.value = getErrorMessage(failure)
    loading.value = false
    return
  }
  await loadTasks()
})

async function removeTask() {
  if (deleting.value || !candidate.value) return
  deleting.value = true
  error.value = ''
  feedback.value = ''
  try {
    const id = candidate.value.id
    await taskService.remove(id)
    tasks.value = tasks.value.filter(task => task.id !== id)
    candidate.value = null
    feedback.value = 'Tugas berhasil dihapus.'
  } catch (failure) {
    error.value = getErrorMessage(failure)
    candidate.value = null
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <section>
    <div class="heading">
      <div><h1>Tugas</h1><p>Lihat pekerjaan per pengguna dan perbarui statusnya.</p></div>
      <RouterLink class="button" :to="{ path: '/tasks/new', query: filter ? { userId: filter } : {} }">+ Tambah tugas</RouterLink>
    </div>
    <div v-if="candidate" class="confirm panel" role="alert">
      <div><strong>Hapus tugas?</strong><p>{{ candidate.title }}</p></div>
      <div class="actions">
        <button class="secondary" :disabled="deleting" @click="candidate = null">Batal</button>
        <button class="danger" :disabled="deleting" @click="removeTask">{{ deleting ? 'Menghapus…' : 'Konfirmasi hapus' }}</button>
      </div>
    </div>
    <p v-if="feedback" class="notice" role="status">{{ feedback }}</p>
    <div class="panel">
      <div class="panel-title">
        <h2>Daftar tugas</h2>
        <label class="filter">Pemilik tugas
          <select v-model="filter" :disabled="Boolean(candidate)" @change="feedback = ''; loadTasks()">
            <option value="">Semua pengguna</option>
            <option v-for="user in users" :key="user.id" :value="user.id">{{ user.name }}</option>
          </select>
        </label>
      </div>
      <p v-if="loading" class="state" role="status">Memuat tugas…</p>
      <p v-if="error" class="state error" role="alert">{{ error }}</p>
      <p v-if="!loading && !error && !tasks.length" class="state">Belum ada tugas untuk pilihan ini.</p>
      <table v-if="!loading && tasks.length">
        <thead><tr><th>Judul tugas</th><th>Pemilik</th><th>Status</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr v-for="task in tasks" :key="task.id">
            <td><strong>{{ task.title }}</strong></td>
            <td>{{ ownerName[task.userId] || task.userId }}</td>
            <td><span class="status" :class="{ done: task.done }">{{ task.done ? 'Selesai' : 'Belum selesai' }}</span></td>
            <td>
              <div class="actions">
                <RouterLink :to="'/tasks/' + task.id + '/edit'">Edit</RouterLink>
                <button class="text-danger" :disabled="Boolean(candidate)" @click="candidate = task; feedback = ''">Hapus</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
