<template>
  <div class="card p-3">
    <h4 class="mb-3 text-center">Employee Form</h4>

    <form @submit.prevent="handle">
      <input
        type="text"
        v-model="porm.name"
        placeholder="Enter name"
        class="form-control mb-2"
      >

      <input
        type="textw"
        v-model="porm.email"
        placeholder="Enter email"
        class="form-control mb-2"
      >

      <button type="submit" class="btn btn-primary w-100">Submit</button>
    </form>

    <hr>

    <div v-if="employees.length">
      <h5>Saved Employees</h5>
      <ul class="list-group">
        <li v-for="(emp, i) in employees" :key="i" class="list-group-item d-flex justify-content-between">
          <span>{{ emp.name }} ({{ emp.email }})</span>
          <button class="btn btn-sm btn-danger" @click="remove(i)">Delete</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const porm = ref({
  name: '',
  email: ''
})


const employees = ref([])


onMounted(() => {
  const savedForm = localStorage.getItem('porm')
  const savedEmployees = localStorage.getItem('employees')

  if (savedForm) {
    try {
      porm.value = JSON.parse(savedForm)
    } catch {
      console.warn('Invalid form data in localStorage')
    }
  }

  if (savedEmployees) {
    try {
      employees.value = JSON.parse(savedEmployees)
    } catch {
      console.warn('Invalid employees data in localStorage')
    }
  }
})


watch(
  porm,
  (newval) => {
    localStorage.setItem('porm', JSON.stringify(newval))
  },
  { deep: true }
)

function handle() {
  console.log('Form submitted:', porm.value)
  employees.value.push({ ...porm.value })
  localStorage.setItem('employees', JSON.stringify(employees.value))

  alert('Successfully submitted!')
  localStorage.removeItem('porm')
  porm.value = { name: '', email: '' }
}

function remove(index) {
  employees.value.splice(index, 1)
  localStorage.setItem('employees', JSON.stringify(employees.value))
}
</script>
