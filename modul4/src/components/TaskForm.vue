<script setup>
import { ref } from 'vue'
const emit = defineEmits(['add'])
const judul = ref('')
function kirim() {
  const bersih = judul.value.trim()
  if (!bersih) return
  emit('add', bersih)
  judul.value = ''
}
</script>

<template>
  <form @submit.prevent="kirim">
    <label for="judul">Tugas praktikum</label>
    <div class="baris">
      <input id="judul" v-model="judul" placeholder="Tulis judul tugas" required>
      <button :disabled="!judul.trim()">Tambah</button>
    </div>
  </form>
</template>
