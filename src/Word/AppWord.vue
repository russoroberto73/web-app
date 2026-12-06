<template>
  <div id="AppWord">
  <RouterView />
  </div>
</template>
<script setup lang="ts">

  import { AppWord } from '@/Word/assets/config/App'
  AppWord.Inizializza()
</script>
