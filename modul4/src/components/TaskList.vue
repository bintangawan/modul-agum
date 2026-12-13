<script setup>
import TaskItem from './TaskItem.vue'
defineProps({ daftar: { type: Array, required: true } })
defineEmits(['toggle', 'remove', 'edit'])
</script>

<template>
  <ul v-if="daftar.length">
    <TaskItem v-for="tugas in daftar" :key="tugas.id" :tugas="tugas"
      @toggle="$emit('toggle', $event)" @remove="$emit('remove', $event)" @edit="$emit('edit', $event)" />
  </ul>
  <p v-else>Belum ada tugas dalam daftar ini.</p>
</template>
