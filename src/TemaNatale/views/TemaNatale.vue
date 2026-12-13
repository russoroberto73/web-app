<template>
  <div class="bg-[#abcdef] text-center h-full">
    <h1 class="text-4xl font-bold text-Text pt-10">
      Benvenuto nel tuo tema natale personalizzato!<br /><br />
      realizzato da Roberto, Alessandro e Silvia
    </h1>
    <div class="mt-10 text-2xl" v-if="!Accesso">
      Immetti le credenziali che ti abbiamo fornito<br /><br />
      Utente:
      <input v-model="Nikname" type="text" class="border-2 border-Text rounded-md p-2" placeholder="Nome utente" />
      Password:
      <input v-model="Password" type="text" class="border-2 border-Text rounded-md p-2" placeholder="Password" /><br />
      <button class="bg-bottoni text-Text rounded-[20px] p-5 mt-4 hover:bg-ButtonHover" @click="Accedi">
        Accedi
      </button>
    </div>
    <div v-if="Errore" class="text-red-500 mt-4">
      {{ Errore }}
    </div>
    <template v-if="Accesso">
      <template v-if="Nikname === 'Roberto'">
        <template v-for="(utente, index) in elencoUtenti" :key="index">
          <button class="cursor-pointer bg-bottoni p-2 rounded-[20px] m-3"
            :class="utente.Nikname === Dati?.Nikname ? 'Attivo' : ''" @click="CambiUtenti(utente.Nikname as string)">
            {{ utente.Nikname }}
          </button>
        </template>
      </template>
      <div class="mt-1 text-[12px] bg-white w-[650px] m-auto TemaNatale" v-if="Dati">
        <div class="text-left w-[fit-content] m-auto">
          <pre class="hidden">{{ Dati.Nikname }}</pre>
          <table>
            <tr>
              <td class="flex justify-center items-center h-[140px]">
                <div>
                  {{ Dati.Nome }}<br />
                  Nat<span v-if="Dati.Sesso === 'M'">o</span>
                  <span v-else>a</span> a {{ Dati.LuogoNascita }} il
                  {{ DataItaliana(Dati?.DataNascita as string | undefined) }} alle ore
                  {{ Dati.OraNascita }}<br />
                  <div>
                    Segno zodiacale: {{ SegnoDaIdANome((Dati as any).Segni.Sole.Pianeta.IdSegno as string) }}
                    <br />
                    Ascendende in <b>{{ SegnoDaIdANome((Dati as any).Segni.Ascendente.Pianeta.IdSegno) }}</b><br />
                    Luna in <b>{{ SegnoDaIdANome((Dati as any).Segni.Luna.Pianeta.IdSegno) }}</b>
                  </div>
                </div>
              </td>
              <td class="align-top">
                <img :src="SegnoDaIdAImmagine((Dati as any).Segni.Sole.Pianeta.IdSegno) as string" class="w-[140px]" />
              </td>
            </tr>
            <tr>
              <td colspan="2" class="text-center">
                <img src="./immagini/Silvia.jpg" v-if="Dati.Nikname === 'Silvia'" />
                <img src="./immagini/Roberto.jpg" v-else-if="Dati.Nikname === 'Roberto'" />
              </td>
            </tr>
          </table>
        </div>

        <div class="border border-5 border-red-900 m-5">
          <div class="text-center bg-blue-200 text-3xl pb-[30px]">Caratteristiche del segno</div>
          <div class="mx-4">
            <div v-html="Polarità" class="text-justify bg-gray-100 pb-[10px] px-2" />
            <div v-html="Elemento" class="text-justify bg-gray-300 pb-[10px] px-2" />
            <div v-html="Stagione" class="text-justify bg-gray-100 pb-[10px] px-2" />
            <div v-html="Natura" class="text-justify bg-gray-300 pb-[10px] px-2" />
            <div v-html="Quadruplicità" class="text-justify bg-gray-100 pb-[10px] px-2" />
            <div v-html="Governatore" class="text-justify bg-gray-300 pb-[10px] px-2" />
            <div v-html="Opposto" class="text-justify bg-gray-100 pb-[10px] px-2" />
            <div class="text-justify bg-gray-300 pb-[10px] px-2">
              <span v-html="DatiSegno((Dati as any).Segni.Sole.Pianeta.IdSegno)?.Significato"></span>
              <br />
              <span v-html="DatiSegno((Dati as any).Segni.Sole.Pianeta.IdSegno)?.PuntiDiForza"></span>
              <br />
              <span v-html="DatiSegno((Dati as any).Segni.Sole.Pianeta.IdSegno)?.PuntiDiDebolezza"></span>
            </div>
          </div>
          <div class="bg-blue-200 mx-[15px]">
            <div class="text-2xl py-[10px] px-2">I pianeti</div>
            <div class="text-justify px-2" v-html="PianetiSiglificto"></div>
            <div class="text-justify bg-gray-100 pb-[10px] px-2">
              <div class="py-[10px]">I pianeti si suddividono in diverse tipologie:</div>
              <div v-for="(tipologiaPianeti, index) in elencoTipologiaPianeti" :key="index"
                class="grid grid-cols-[85px_1fr] gap-1">
                <span>{{ tipologiaPianeti.Nome }}</span>
                <span v-html="tipologiaPianeti.Significato"></span><br />
              </div>
            </div>
            <div v-for="(tipologiaPianeti, index) in elencoTipologiaPianeti" :key="index">
              <span class="font-bold text-xl">{{ tipologiaPianeti.Nome }}</span>
              <div v-for="(pianeta, index) in Pianeta(tipologiaPianeti.Id as string)" :key="index" class="text-left">
                <span>
                  <span v-html="pianeta.Nome" class="hidden" />
                  <span
                    v-html="PianetaSignificato({ ...pianeta, Nome: pianeta.Nome as string }, 'Significato')"></span><br />
                  <div v-html="Casa(pianeta.Nome as string)" class="mt-0" />
                  <div v-html="PianetaSegno({ ...pianeta, Nome: pianeta.Nome as string }, 'PianetaNelSegno')"
                    class="mt-5" />
                  <div v-html="PianetaCasaSegno(pianeta.Nome as string)" class="mt-0'" />
                </span>
                <br />
              </div>
              <br />
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
<script setup lang="ts">
  import { watch } from 'vue'
  import { DataItaliana } from '@/assets/helpers/helpers'
  import { DatiSegno, elencoUtenti, Accesso, Nikname, Password, Errore, Dati, Accedi, CambiUtenti, SegnoDaIdANome, SegnoDaIdAImmagine, Polarità, Elemento, Stagione, Natura, Quadruplicità, Governatore, Opposto, elencoTipologiaPianeti, PianetiSiglificto, elencoPianeti, Pianeta, PianetaSignificato, Casa, PianetaSegno, PianetaCasaSegno } from '@/TemaNatale/assets/config/TemaNatale'
  watch(elencoUtenti, (newVal) => {
    Dati.value = newVal.find((utente) => utente.Nikname === 'Roberto') ?? null
  })
</script>
<style scoped lang="scss">
  .Attivo {
    background-color: rgb(136, 186, 136);
  }
</style>
