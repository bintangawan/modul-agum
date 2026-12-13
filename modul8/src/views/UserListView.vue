<script setup>
import { onMounted, ref } from 'vue'
import { getErrorMessage } from '../services/api'
import { userService } from '../services/userService'

const users = ref([])
const loading = ref(true)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    users.value = await userService.list()
  } catch (failure) {
    error.value = getErrorMessage(failure)
  } finally {
    loading.value = false
  }
}
onMounted(load)
</script>

<template>
  <section>
    <div class="heading">
      <div><h1>Pengguna</h1><p>Kelola pengguna dan lihat tugas mereka.</p></div>
      <RouterLink class="button" to="/users/new">+ Tambah pengguna</RouterLink>
    </div>
    <div class="panel">
      <div class="panel-title"><h2>Daftar pengguna</h2><span v-if="!loading && !error">{{ users.length }} pengguna</span></div>
      <p v-if="loading" class="state" role="status">Memuat pengguna…</p>
      <div v-else-if="error" class="state"><p class="error" role="alert">{{ error }}</p><button class="secondary" @click="load">Coba lagi</button></div>
      <p v-else-if="!users.length" class="state">Belum ada pengguna.</p>
      <table v-else>
        <thead><tr><th>Nama</th><th>Surel</th><th>Aksi</th></tr></thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td><strong>{{ user.name }}</strong></td>
            <td>{{ user.email }}</td>
            <td><RouterLink :to="'/users/' + user.id">Detail</RouterLink></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
