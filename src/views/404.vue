<template>
  <div class="bg-white">
  <h1>Hostname: {{ hostname }}<br />404 - Page Not Found</h1>
  </div>
</template>
<script setup lang="ts">
  const hostname = window.location.hostname
</script>
<style lang="scss" scoped></style>
