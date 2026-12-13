<template>
    <div id="Box">
        <div id="Parte1" class="flex flex-col">
            <div class="mt-[0px] justify-center items-center flex flex-col h-full">
                <img src="./immagini/struttura.png" id="struttura" />
                <div>+</div>
                <img src="./immagini/cassa.png" id="cassa" />
                <div>+</div>
                <img src="./immagini/cellulare.png" id="cellulare" />
            </div>
        </div>
        <div id="Parte2">
            <p>
                Se sei interessato a ricevere informazioni su <span id="Parlino">Parlino</span>, puoi lasciare la tua
                email.
            </p>
            <p class="desktop:mt-[50px] text-center grid grid-rows-2" id="Sondaggio">
                <input v-model="Email" type="text" placeholder="Scrivi la tua mail"
                    class="text-center border border-[2px] border-blue-900 text-[12px] mt-5 h-[35px] desktop:text-[25px]" />
            <div>
                <button id="invia"
                    :class="!Verifica ? 'disabilitato' : 'abilitato'" @click="AggiungiMail"
                    :disabled="!Verifica">Invia</button>
            </div>
            </p>
        </div>
    </div>
</template>
<script setup lang="ts">
    import { ref, computed } from 'vue'
    import { Db } from '@/Firebase/Store'
  import { ConnDb } from '@/Firebase/conn/VetrinaDashboard'
    import { useTable } from '@/Firebase/useTable'
    import { storeToRefs } from 'pinia'
  const FirebaseLandingpage = Db.TabelleStore(ConnDb, 'landingpage')
  const useStoreLandingpage = FirebaseLandingpage()
  const { getElenco: DatiLandingpage } = storeToRefs(useStoreLandingpage)
  const { elenco: ElencoLandingpage } = useTable(DatiLandingpage)
    const Inserito = ref(false)
    const Email = ref('')
    const AggiungiMail = () => {
      Inserito.value = true
      useStoreLandingpage.Aggiungi({ email: Email.value })
    }
    const Verifica = computed(() => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email.value)
    })

    import "./assets/styles/sondagio.css"
</script>

