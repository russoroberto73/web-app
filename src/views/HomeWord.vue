<template>
  <main id="AppWord" class="bg-white h-[calc(100vh)]">
    <RouterView />
  </main>
</template>
<script setup lang="ts">

  import { HomeWord } from '@/Word/assets/config/HomeWord'
  HomeWord.Inizializza()
</script>
