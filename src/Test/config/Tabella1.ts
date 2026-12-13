import { computed } from 'vue'
  import { storeToRefs } from 'pinia'
  import { Db } from '@/Firebase/Store'
  import { ConnDb } from '@/Firebase/conn/Test'
  import { useTable } from '@/Firebase/useTable'
  const FirebaseTabella = Db.TabelleStore(ConnDb, 'tabella1')
  const useStore = FirebaseTabella()


  const { getElenco: Dati } = storeToRefs(useStore)
  const { elenco, filtro, ordina } = useTable(Dati)
  const ProssimoElemento = {
    Id: {
      Type: 'string',
      Value: '-1',
      Prossimo: '0'
    },
    Campo1: {
      Type: 'string',
      Value: 'Tabella vuota',
      Prossimo: '',
      Filtro: true,
    },
    Campo2: {
      Type: 'string',
      Value: 'Tabella vuota',
      Prossimo: '',
      Filtro: true,
    },
    Campo3: {
      Type: 'date',
      Value: 'Tabella vuota',
      Prossimo: new Date()
    }
  }
  const Items = computed(() => {
    if (elenco.value.length === 0) {
      return [ProssimoElemento]
    } else {
      const array = elenco.value.map((item) => {
        return {
          Id: {
            Type: 'string',
            Value: item.Id
          },
          Campo1: {
            Etichetta: 'Etichetta Campo 1',
            Type: 'string',
            Value: item.Campo1,
            Valido: true
          },
          Campo2: {
            Etichetta: 'Etichetta Campo 2',
            Type: 'string',
            Value: item.Campo2,
            Valido: true
          },
          Campo3: {
            Type: 'date',
            Value: item.Campo3,
            Valido: true
          }
        }
      })
      return array
    }
  })
  import "@/Test/styles/Tabella.css"
  export const Tabella1 = {
    useStore,
    Items,
    filtro,
    ordina
  }
