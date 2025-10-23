<template>
  <form @submit.prevent="submit" class="card p-3 mb-3">
    <h5>Add Employee</h5>
    <input v-model="emp.name" placeholder="Full Name" class="form-control mb-2" required>
    <input v-model="emp.email" placeholder="Email" class="form-control mb-2" required>
    <button class="btn btn-success w-100">Save</button>
  </form>
</template>

<script setup>
import { reactive } from 'vue'
const emit = defineEmits(['save'])
const emp = reactive({ id: null, name: '', email: '' })

function submit() {
  emit('save', { ...emp })
  emp.id = null
  emp.name = ''
  emp.email = ''
}
</script>
