import { Db } from '@/Firebase/Store'
import { ConnDb } from '@/Firebase/conn/VetrinaDashboard'
const FirebaseUtenti = Db.TabelleStore(ConnDb, 'temanataleutenti')
const FirebaseSegni = Db.TabelleStore(ConnDb, 'temanatalesegni')
const FirebaseElementi = Db.TabelleStore(ConnDb, 'temanataleelementi')
const FirebasePianetiCaseSegni = Db.TabelleStore(ConnDb, 'temanatalepianeticasesegni')
const FirebasePolaritàSegni = Db.TabelleStore(ConnDb, 'temanatalepolaritasegni')
const FirebaseGovernatoriSegni = Db.TabelleStore(ConnDb, 'temanatalegovernatorisegni')
const FirebaseOppostoSegni = Db.TabelleStore(ConnDb, 'temanataleoppostosegni')
const FirebaseCase = Db.TabelleStore(ConnDb, 'temanatalecase')
const FirebasePianeti = Db.TabelleStore(ConnDb, 'temanatalepianeti')
const FirebaseTipologiaPianeti = Db.TabelleStore(ConnDb, 'temanataletipologiapianeti')
const FirebaseStagioni = Db.TabelleStore(ConnDb, 'temanatalestagioni')
const FirebaseNatura = Db.TabelleStore(ConnDb, 'temanatalenatura')
const FirebaseQuadruplicitàSegni = Db.TabelleStore(ConnDb, 'temanatalequadruplicitasegni')

const Iniziaizza = () => {
  FirebaseUtenti().Elenco()
  FirebaseSegni().Elenco()
  FirebaseElementi().Elenco()
  FirebasePolaritàSegni().Elenco()
  FirebaseGovernatoriSegni().Elenco()
  FirebaseOppostoSegni().Elenco()
  FirebaseCase().Elenco()
  FirebasePianeti().Elenco()
  FirebaseTipologiaPianeti().Elenco()
  FirebaseStagioni().Elenco()
  FirebaseNatura().Elenco()
  FirebaseQuadruplicitàSegni().Elenco()
  FirebasePianetiCaseSegni().Elenco()
}
export { Iniziaizza }
