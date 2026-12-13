<template>
  <main id="AppTemaNatale" class="bg-white h-[calc(100vh)]">
  
    <RouterView />
  </main>
</template>

<script setup lang="ts">
  import { Iniziaizza } from '@/TemaNatale/assets/config/HomeTemaNatale'
  Iniziaizza()
</script>
