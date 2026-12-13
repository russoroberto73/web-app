import { Db } from '@/Firebase/Store'
import { ConnDb } from '@/Firebase/conn/VetrinaDashboard'

const FirebaseHandiphoneCategorie = Db.TabelleStore(ConnDb, 'handiphonecategorie')
const FirebaseHandiphoneParoleFrasi = Db.TabelleStore(ConnDb, 'handiphonefrasi')


const Inizializza = () => {
  FirebaseHandiphoneCategorie().Elenco()
  FirebaseHandiphoneParoleFrasi().Elenco()
}
export const HomeWord = { Inizializza }

