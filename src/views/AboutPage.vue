<template>
  <div class="card p-4 text-center">
    <h4 class="mb-3">About This App</h4>

    <hr />

    <h6 class="mt-3">Developer: {{ name }}</h6>
    <p>Course: {{ course }}</p>

    <div class="mt-4">
      <p>Click counter example (Options API):</p>
      <button class="btn btn-outline-primary me-2" @click="increment">Click Me</button>
      <span class="badge bg-secondary">{{ count }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutPage',
  data() {
    return {
      name: 'Karl Fritz Pagas',
      course: 'Domain Course 301 - VueJS 3',
      count: 0
    }
  },
  methods: {
    increment() {
      this.count++
    }
  }
}
</script>

<style scoped>
p {
  font-size: 15px;
}
</style>
