import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useCrud } from '@/Firebase/Service'
//import { ConnDb } from '@/Firebase/conn/Test'

type TypeElemento = {
  [key: string]: unknown
}
const TabelleStore = (ConnDb: Parameters<typeof useCrud>[0], tabella: string) => {
  const Db = defineStore('Db' + tabella, () => {
    const crud = useCrud(ConnDb, tabella)

    const Collezione = ref<TypeElemento[]>([])

    const getElenco = computed(() => Collezione.value)

    async function Elenco() {
      Collezione.value = await crud.Elenco()
    }

    async function Aggiungi(elemento: TypeElemento) {
      const nuovo = await crud.Aggiungi(elemento)

      if (nuovo) {
        Collezione.value.push(nuovo)
      }
    }

    async function Aggiorna(elemento: TypeElemento) {
      const aggiornato = await crud.Aggiorna(elemento)

      if (aggiornato) {
        const index = Collezione.value.findIndex((x) => x.Id === aggiornato.Id)

        if (index !== -1) {
          Collezione.value[index] = aggiornato
        }
      }
    }

    async function Elimina(id: string) {
      if (await crud.Elimina(id)) {
        Collezione.value = Collezione.value.filter((x) => x.Id !== id)
      }
    }

    return {
      Collezione,
      getElenco,
      Elenco,
      Aggiungi,
      Aggiorna,
      Elimina,
    }
  })
  return Db
}
export const Db = { TabelleStore }
