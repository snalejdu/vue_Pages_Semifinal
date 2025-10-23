<template>
  <div class="container py-4">
    <h2 class="text-center mb-3">Employee Manager</h2>

    <nav class="text-center mb-4">
      <router-link to="/" class="btn btn-primary me-2">Home</router-link>
      <router-link to="/about" class="btn btn-outline-secondary me-2">About</router-link>
      <router-link to="diff" class="btn btn-outline-secondary">difference between com and opt api</router-link>
    </nav>

    <router-view />
  </div>
</template>
