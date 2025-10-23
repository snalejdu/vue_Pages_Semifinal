<template>
  <div class="container py-4">
    <h3 class="text-center mb-4">Combined Counter Example</h3>

    <section class="card p-3 mb-4">
      <h5>Options API Counter</h5>
            <p v-if="optionsCount === 0" class="text-danger">This is now 0</p>
      <p>Count: <strong>{{ optionsCount }}</strong></p>
      <button class="btn btn-success me-2" @click="incrementOptions">Increment</button>
      <button class="btn btn-danger" @click="decrementOptions">Decrement</button>
    </section>


    <section class="card p-3">
      <h5>Composition API Counter</h5>
      <p v-if="compositionCount === 0" class="text-danger">This is now 0</p>
      <p>Count: <strong>{{ compositionCount }}</strong></p>
      <button class="btn btn-success me-2" @click="incrementComposition">Increment</button>
      <button class="btn btn-danger" @click="decrementComposition">Decrement</button>
    </section>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'DiffOfComOpt',

  data() {
    return {
      optionsCount: 0
    }
  },
  methods: {
    incrementOptions() {
      this.optionsCount++
    },
    decrementOptions() {

      if(this.optionsCount !== 0){
        this.optionsCount--
      }else{
        return
      }
    }
  },


  setup() {
    const compositionCount = ref(0)

    const incrementComposition = () => {
      compositionCount.value++
    }

    const decrementComposition = () => {
      if (compositionCount.value > 0) {
        compositionCount.value--
      }
    }

    return { compositionCount, incrementComposition, decrementComposition }
  }
}
</script>

<style scoped>
section {
  max-width: 400px;
  margin: 0 auto;
}
button {
  margin-top: 0.5rem;
}
</style>
