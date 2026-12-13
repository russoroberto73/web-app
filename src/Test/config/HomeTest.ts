import { Db } from '@/Firebase/Store'
import { ConnDb } from '@/Firebase/conn/Test'

const FirebaserTabella1 = Db.TabelleStore(ConnDb, 'tabella1')

const Inizializza = () => {
  FirebaserTabella1().Elenco()
}

import "@/Test/styles/HomeTest.css"
export const HomeTest = {
  Inizializza
}
