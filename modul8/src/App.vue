<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { api } from './services/api'

const route = useRoute()
const connection = ref('Memeriksa API')
const healthy = ref(false)
const current = computed(() => route.path.startsWith('/tasks') ? '/tasks' : '/users')

onMounted(async () => {
  try {
    const { data } = await api.get('/health')
    healthy.value = data.status === 'ok'
  } catch {
    healthy.value = false
  }
  connection.value = healthy.value ? 'API terhubung' : 'API tidak terhubung'
})
</script>

<template>
  <div class="workspace">
    <header class="sidebar">
      <RouterLink class="brand" to="/users"><span class="mark" aria-hidden="true">D</span> Ruang Tugas</RouterLink>
      <nav aria-label="Navigasi utama">
        <RouterLink to="/users" :class="{ current: current === '/users' }">Pengguna</RouterLink>
        <RouterLink to="/tasks" :class="{ current: current === '/tasks' }">Tugas</RouterLink>
      </nav>
      <p class="identity">Dafa Ikhwanu Shafa</p>
    </header>
    <main class="main">
      <div class="topbar">
        <span>Praktikum Pemrograman Web</span>
        <span class="connection" :class="{ healthy }"><i aria-hidden="true"></i>{{ connection }}</span>
      </div>
      <div class="content"><RouterView /></div>
    </main>
  </div>
</template>
