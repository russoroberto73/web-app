<script setup lang="ts">
  import { getDomainArea } from './config/domini'
  const Area = getDomainArea()
</script>

<template>
  <component :is="Area.Componente" />
</template>
