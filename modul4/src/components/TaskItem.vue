<script setup>
defineProps({ tugas: { type: Object, required: true } })
defineEmits(['toggle', 'remove'])
</script>

<template>
  <li>
    <label>
      <input type="checkbox" :checked="tugas.done" @change="$emit('toggle', tugas.id)">
      <span :class="{ selesai: tugas.done }">{{ tugas.title }}</span>
    </label>
    <button @click="$emit('remove', tugas.id)">Hapus</button>
  </li>
</template>
