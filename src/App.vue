<script setup lang="ts">
  import { width, Area, Inizializza } from '@/config/App'
  Inizializza()
</script>

<template>
    <div id="TestBreakpoint" class="hidden">{{ width }}</div>
  <component :is="Area.Componente" />
</template>
