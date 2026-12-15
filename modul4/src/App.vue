<script setup>
import { computed, reactive, ref, watch } from 'vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'

const kunci = 'farhan.taskflow.v1'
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
const progres = computed(() => tugas.length ? Math.round(selesai.value * 100 / tugas.length) : 0)
const kapasitasTerlewati = computed(() => tugas.length > 10)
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
function edit({ id, title }) {
  const item = tugas.find(t => t.id === id)
  const judul = title.trim()
  if (item && judul) item.title = judul
}
function hapusSelesai() {
  for (let i = tugas.length - 1; i >= 0; i--) {
    if (tugas[i].done) tugas.splice(i, 1)
  }
}
function hapus(id) {
  const i = tugas.findIndex(t => t.id === id)
  if (i >= 0) tugas.splice(i, 1)
}
</script>

<template>
  <main>
    <header><p>MHD FARHAN ADITIYA · IK-5</p><h1>TaskFlow</h1></header>
    <div class="progres">
      <p aria-live="polite">Progres: {{ progres }}% · {{ selesai }} dari {{ tugas.length }} selesai</p>
      <progress :value="progres" max="100" aria-label="Progres penyelesaian tugas"></progress>
      <button type="button" :disabled="selesai === 0" @click="hapusSelesai">Hapus yang Selesai</button>
    </div>
    <TaskForm @add="tambah" />
    <p v-if="kapasitasTerlewati" role="alert">Daftar berisi lebih dari 10 tugas.</p>
    <nav aria-label="Filter tugas">
      <button v-for="opsi in ['Semua', 'Aktif', 'Selesai']" :key="opsi"
        :aria-pressed="filter === opsi" @click="filter = opsi">{{ opsi }}</button>
    </nav>
    <TaskList :daftar="terlihat" @toggle="tandai" @remove="hapus" @edit="edit" />
  </main>
</template>
