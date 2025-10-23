<template>
  <div>
    <h5>Employee List</h5>
    <ul class="list-group">
      <li
        v-for="e in employees"
        :key="e.id"
        class="list-group-item d-flex justify-content-between align-items-center"
        :class="{ 'list-group-item-info': activeId === e.id }"
        @click="setActive(e.id)"
      >
        <div>
          <strong>{{ e.name }}</strong><br>
          <small>{{ e.email }}</small>
        </div>
        <button class="btn btn-sm btn-outline-danger" @click.stop="$emit('delete', e.id)">🗑</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'
defineProps(['employees'])
const activeId = ref(null)

function setActive(id) {
  activeId.value = id
}
</script>
