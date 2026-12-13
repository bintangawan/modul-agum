<script setup>
import { ref } from 'vue'

const props = defineProps({ tugas: { type: Object, required: true } })
const emit = defineEmits(['toggle', 'remove', 'edit'])
const mengedit = ref(false)
const judul = ref('')

function bukaEdit() {
  judul.value = props.tugas.title
  mengedit.value = true
}

function simpan() {
  const title = judul.value.trim()
  if (!title) return
  emit('edit', { id: props.tugas.id, title })
  mengedit.value = false
}
</script>

<template>
  <li>
    <form v-if="mengedit" class="baris editor" @submit.prevent="simpan">
      <input v-model="judul" aria-label="Judul baru" required>
      <button type="submit">Simpan</button>
      <button type="button" @click="mengedit = false">Batal</button>
    </form>
    <template v-else>
      <label class="nama-tugas">
        <input type="checkbox" :checked="tugas.done" @change="emit('toggle', tugas.id)">
        <span :class="{ selesai: tugas.done }">{{ tugas.title }}</span>
      </label>
      <div class="aksi-tugas">
        <button type="button" @click="bukaEdit">Edit</button>
        <button type="button" @click="emit('remove', tugas.id)">Hapus</button>
      </div>
    </template>
  </li>
</template>
