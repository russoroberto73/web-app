<script setup lang="ts">
  import VetrinaApp from './Vetrina/views/App/AppVetrina.vue'
  import TestApp from './AppTest.vue'
  import WordApp from './Word/AppWord.vue'
  const Hostname = window.location.hostname
  const Dominio = 'russoroberto73.it'
</script>

<template>
  <VetrinaApp v-if="Hostname === `sv.${Dominio}` || Hostname === Dominio || Hostname === `www.${Dominio}`" />
  <TestApp v-else-if="Hostname === `test.${Dominio}` || Hostname === `www.test.${Dominio}`" />
  <WordApp v-else-if="Hostname === `word.${Dominio}` || Hostname === `www.word.${Dominio}`" />
  <main v-else class="app-fallback">
    <h1>You did it!</h1>
    <p>Welcome to the app.</p>
  </main>
</template>
