<script setup>
import { computed, reactive, ref, watch } from 'vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'

const kunci = 'agum.taskflow.v1'
function bacaTugas() {
  try {
    const data = JSON.parse(localStorage.getItem(kunci))
    return Array.isArray(data) ? data.filter(t => t && typeof t.title === 'string' && typeof t.done === 'boolean' && typeof t.id === 'string') : []
  } catch {
    return []
  }
}
const tugas = reactive(bacaTugas())
const filter = ref('Semua')
const selesai = computed(() => tugas.filter(t => t.done).length)
const terlihat = computed(() => tugas.filter(t =>
  filter.value === 'Semua' || t.done === (filter.value === 'Selesai')
))
watch(tugas, daftar => localStorage.setItem(kunci, JSON.stringify(daftar)))
function tambah(title) {
  tugas.push({ id: crypto.randomUUID(), title, done: false })
}
function tandai(id) {
  const item = tugas.find(t => t.id === id)
  if (item) item.done = !item.done
}
function hapus(id) {
  const i = tugas.findIndex(t => t.id === id)
  if (i >= 0) tugas.splice(i, 1)
}
</script>

<template>
  <main>
    <header><p>AGUM WICAKSANA · IK-5</p><h1>TaskFlow</h1></header>
    <TaskForm @add="tambah" />
    <p aria-live="polite">{{ selesai }} dari {{ tugas.length }} tugas selesai</p>
    <nav aria-label="Filter tugas">
      <button v-for="opsi in ['Semua', 'Aktif', 'Selesai']" :key="opsi"
        :aria-pressed="filter === opsi" @click="filter = opsi">{{ opsi }}</button>
    </nav>
    <TaskList :daftar="terlihat" @toggle="tandai" @remove="hapus" />
  </main>
</template>
