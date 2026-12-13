<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getErrorMessage } from '../services/api'
import { userService } from '../services/userService'

const route = useRoute()
const user = ref(null)
const tasks = ref([])
const loading = ref(true)
const error = ref('')

watch(() => route.params.id, async (id, previous, onCleanup) => {
  let active = true
  onCleanup(() => { active = false })
  loading.value = true
  error.value = ''
  try {
    const [person, items] = await Promise.all([userService.detail(id), userService.tasks(id)])
    if (active) {
      user.value = person
      tasks.value = items
    }
  } catch (failure) {
    if (active) error.value = getErrorMessage(failure)
  } finally {
    if (active) loading.value = false
  }
}, { immediate: true })
</script>

<template>
  <section>
    <RouterLink class="back" to="/users">← Daftar pengguna</RouterLink>
    <p v-if="loading" class="panel state" role="status">Memuat detail pengguna…</p>
    <p v-else-if="error" class="panel state error" role="alert">{{ error }}</p>
    <template v-else>
      <div class="heading">
        <div><h1>{{ user.name }}</h1><p>{{ user.email }}</p></div>
        <RouterLink class="button" :to="{ path: '/tasks/new', query: { userId: user.id } }">+ Tambah tugas</RouterLink>
      </div>
      <div class="panel">
        <div class="panel-title"><h2>Tugas pengguna</h2><span>{{ tasks.length }} tugas</span></div>
        <p v-if="!tasks.length" class="state">Pengguna ini belum punya tugas.</p>
        <ul v-else class="items">
          <li v-for="task in tasks" :key="task.id">
            <RouterLink :to="'/tasks/' + task.id + '/edit'">{{ task.title }}</RouterLink>
            <span class="status" :class="{ done: task.done }">{{ task.done ? 'Selesai' : 'Belum selesai' }}</span>
          </li>
        </ul>
      </div>
    </template>
  </section>
</template>
