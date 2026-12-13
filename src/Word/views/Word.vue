<template>
    <main>
    <div>
      <div>
        <div id="Predizione">
          {{ Predizione }}
        </div>
        <textarea
          @keyup="(event) => Onkeyup(event.key)"
          v-model="Testo"

        />
        <div class="pt-5 bg-Sfondo">
          <button
            class="bg-red-500"
            @click=";(Backup = Testo), (Testo = ''), (Contatore = Max)"
          >
            Cacella
          </button>
        </div>
        <button class="!bg-green-500" @click="Testo = Backup">
          Ripristina</button
        ><br />
        <div id="Contatore">{{ Contatore }}</div>
      </div>
    </div>
  </main>

</template>

<script setup lang="ts">
  import { onMounted } from 'vue'
  import { Testo, Predizione, Backup, Max, Contatore, Contatore_, Onkeyup } from '@/Word/assets/config/Word'
onMounted(() => {
  Contatore_()
})
</script>
