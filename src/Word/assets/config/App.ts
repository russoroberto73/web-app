import { DbVetrinaDashboard } from '@/Vetrina/storesVetrina/TabellaStore'

const FirebaseHandiphoneCategorie = DbVetrinaDashboard.TabelleStore('handiphonecategorie')
const FirebaseHandiphoneParoleFrasi = DbVetrinaDashboard.TabelleStore('handiphonefrasi')


const Inizializza = () => {
  FirebaseHandiphoneCategorie().Elenco()
  FirebaseHandiphoneParoleFrasi().Elenco()
  }
export const AppWord = { Inizializza }

