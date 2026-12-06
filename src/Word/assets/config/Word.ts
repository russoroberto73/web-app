import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTable } from '@/Vetrina/composibleVetrina/useTable'
import { DbVetrinaDashboard } from '@/Vetrina/storesVetrina/TabellaStore'
//const FirebaseHandiphoneCategorie = DbVetrinaDashboard.TabelleStore('handiphonecategorie')
const FirebaseHandiphoneParoleFrasi = DbVetrinaDashboard.TabelleStore('handiphonefrasi')


/*const useStoreCategorie = FirebaseHandiphoneCategorie()
const { getElenco: DatiElencoCategorie } = storeToRefs(useStoreCategorie)
const { elenco: ElencoCategorie } = useTable(DatiElencoCategorie)
*/
const useStoreParoleFrasi = FirebaseHandiphoneParoleFrasi()
const { getElenco: DatiElencoParoleFrasi } = storeToRefs(useStoreParoleFrasi)
const { elenco: ElencoParoleFrasi } = useTable(DatiElencoParoleFrasi)


//const FirebaseParoleFrasi = Pinia.HandiphoneParoleFrasi()
//const Frasi = ElencoParoleFrasi
const Testo = ref('')
const Predizione = ref<string | undefined>('')
const Backup = ref('')
const Max = ref(50)
const Contatore = ref(0)
const Contatore_ = () => {
  setTimeout(() => {
    if (Testo.value.length > 0) {
      Contatore.value--
    }
    if (Contatore.value === 0) {
      Backup.value = Testo.value
      Testo.value = ''
      Contatore.value = Max.value
    }
    Contatore_()
  }, 1000)
}

const Onkeyup = (chr: string) => {
  //console.log(chr)
  Contatore.value = Max.value
  const ArrayParole = Testo.value.split(/(\s+)/).filter(Boolean)
  const UltimoCarattere = Testo.value.substring(Testo.value.length - 1, Testo.value.length)
  const UltimaParola = ArrayParole[ArrayParole.length - 1]
  //console.log(UltimaParola, UltimoCarattere)
  const CodiceFrase = ElencoParoleFrasi.value.find((item) => item.Codice === UltimaParola)
  if (chr === '\\') {
    if (Testo.value.length > 1) {
      Predizione.value = ''
      Backup.value = Testo.value
      Testo.value = ''
      Predizione.value = ''
    } else {
      Testo.value = Backup.value.substring(0, Backup.value.length - 1)
    }
  }
  if (UltimoCarattere === ' ' && Predizione.value != '') {
    let Nuovo = ''
    //console.log(ArrayParole);
    ArrayParole.forEach((item, index) => {
      if (index < ArrayParole.length - 2) {
        Nuovo += item
      }
    })
    if (chr !== 'Backspace') {
      Testo.value = Nuovo + Predizione.value + ' '
    }
    Predizione.value = ''
  }
  if (CodiceFrase) {
    Predizione.value = typeof CodiceFrase['Frase'] === 'string' ? CodiceFrase['Frase'] : undefined
  } else {
    Predizione.value = ''
  }
}

import '@/Word/assets/styles/Word.css'
export  { Testo, Predizione, Backup, Max, Contatore, Contatore_, Onkeyup }
