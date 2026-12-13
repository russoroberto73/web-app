  import { ref,  } from 'vue'
  const isMenuOpen = ref(false)

  import { Db } from '@/Firebase/Store'
  import { ConnDb } from '@/Firebase/conn/VetrinaDashboard'
  const FirebaseLandingpage = Db.TabelleStore(ConnDb, 'landingpage')
  const Iniziaizza = () => {
    FirebaseLandingpage().Elenco()
  }

  import '@/Parlino/assets/styles/HomeParlino.css'

  export { isMenuOpen, Iniziaizza }
