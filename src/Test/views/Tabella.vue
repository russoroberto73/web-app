<template>
  <div>
    <input v-model="filtro" /><br /><br />
    <button @click="ordina('Campo2')" class='hidden'>aas</button>
    <div class="hidde">
      <Rtable :items="Items" :pinia="useStore" IdTabella="Tabella1" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { Tabella1 } from '@/Test/config/Tabella1'
const { useStore, Items, filtro, ordina } = Tabella1
</script>
