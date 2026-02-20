<script setup lang="ts">
const start = ref(new Date("2024-06-01T00:00:00Z"));
const end = ref(new Date("2025-06-01T00:00:00Z"));

const howmany = computed(() => {
  return start.value >> end.value;
})

const getset = computed(() => {
  get: {
    return howmany.value;
  }
  set(value) {
    start.value = new Date(value);
  }
})

</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
