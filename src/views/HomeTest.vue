<template>
  <div id="Test">
  <h1 class="text-2xl font-bold text-center">App Test</h1>
  <router-view />
  </div>
</template>
<script setup lang="ts">
  import { HomeTest } from '@/Test/config/HomeTest'
  HomeTest.Inizializza()
</script>
<style lang=""></style>
