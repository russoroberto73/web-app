import { ref, computed, shallowRef } from 'vue'
import { storeToRefs } from 'pinia'
import { useTable } from '@/Firebase/useTable'
import { Db } from '@/Firebase/Store'
import { ConnDb } from '@/Firebase/conn/VetrinaDashboard'
const Nikname = ref('')
const Password = ref('')
const Accesso = ref(false)
const Errore = ref('')
const Dati = shallowRef<(typeof elencoUtenti.value)[number] | null>(null)
const { getElenco: DatiUtenti } = storeToRefs(Db.TabelleStore(ConnDb, 'temanataleutenti')())
const { elenco: elencoUtenti } = useTable(DatiUtenti)
const { getElenco: DatiSegni } = storeToRefs(Db.TabelleStore(ConnDb, 'temanatalesegni')())
const { elenco: elencoSegni } = useTable(DatiSegni)
const { getElenco: DatiPolaritàSegni } = storeToRefs(Db.TabelleStore(ConnDb, 'temanatalepolaritasegni')())
const { elenco: elencoPolaritàSegni } = useTable(DatiPolaritàSegni)
const { getElenco: DatiElementi } = storeToRefs(Db.TabelleStore(ConnDb, 'temanataleelementi')())
const { elenco: elencoElementi } = useTable(DatiElementi)
const { getElenco: DatiQuadruplicitàSegni } = storeToRefs(Db.TabelleStore(ConnDb, 'temanatalequadruplicitasegni')())
const { elenco: elencoQuadruplicitàSegni } = useTable(DatiQuadruplicitàSegni)
const { getElenco: DatiStagioni } = storeToRefs(Db.TabelleStore(ConnDb, 'temanatalestagioni')())
const { elenco: elencoStagioni } = useTable(DatiStagioni)
const { getElenco: DatiNature } = storeToRefs(Db.TabelleStore(ConnDb, 'temanatalenatura')())
const { elenco: elencoNature } = useTable(DatiNature)
const { getElenco: DatiGovernatoriSegni } = storeToRefs(Db.TabelleStore(ConnDb, 'temanatalegovernatorisegni')())
const { elenco: elencoGovernatoriSegni } = useTable(DatiGovernatoriSegni)
const { getElenco: DatiOpposti } = storeToRefs(Db.TabelleStore(ConnDb, 'temanataleoppostosegni')())
const { elenco: elencoOppostiSegni } = useTable(DatiOpposti)
const { getElenco: DatiTipologiaPianeti } = storeToRefs(Db.TabelleStore(ConnDb, 'temanataletipologiapianeti')())
const { elenco: elencoTipologiaPianeti } = useTable(DatiTipologiaPianeti)
const { getElenco: DatiPianeti } = storeToRefs(Db.TabelleStore(ConnDb, 'temanatalepianeti')())
const { elenco: elencoPianeti } = useTable(DatiPianeti)
const { getElenco: DatiCase } = storeToRefs(Db.TabelleStore(ConnDb, 'temanatalecase')())
const { elenco: elencoCase } = useTable(DatiCase)
const { getElenco: DatiPianetiCaseSegni } = storeToRefs(Db.TabelleStore(ConnDb, 'temanatalepianeticasesegni')())
const { elenco: elencoPianetiCaseSegni } = useTable(DatiPianetiCaseSegni)
const Accedi = () => {
  if (Nikname.value) {
    const utente = elencoUtenti.value.find(
      (utente) => {
        const u = utente as unknown as { Nikname: string; Password: string }
        return u.Nikname === Nikname.value && u.Password === Password.value
      },
    )
    if (utente) {
      Dati.value = utente
      console.log('Accesso riuscito')
      Accesso.value = true
      Errore.value = ''
    } else {
      console.log('Credenziali non valide')
      Accesso.value = false
      Errore.value = 'Credenziali non valide'
    }
  }
}
const CambiUtenti = (nuovoNikname: string) => {
  //Nikname.value = nuovoNikname
  const utente = elencoUtenti.value.find(
    (utente) => {
      const u = utente as unknown as { Nikname: string; Password: string }
      return u.Nikname === nuovoNikname
    },
  )
  if (utente) {
    Dati.value = utente
  }
}
const DatiSegno = computed(() => {
  return (IdSegno: string) => {
    const Segno = elencoSegni.value.find((item) => item.Id === IdSegno)
    if (Segno) {
      return {
        Significato: '<p>Essere del segno del ' + Segno.Nome + ' vol dire che ' + Segno.Significato + '</p>',
        PuntiDiForza: 'I tuoi punti di forza si possono riassumere in<br /><div class="ml-5">' + Segno.Forza + '</div>',
        PuntiDiDebolezza: 'I tuoi punti di debolezza si possono riassumere in<br /><div class="ml-5">' + Segno.Debolezza + '</div>',
      }
    }
    return {}
  }
})
const SegnoDaIdANome = computed(() => {
  return (IdSegno: string) => {
    return elencoSegni.value.find((item) => item.Id === IdSegno)?.Nome
  }
})
const SegnoDaIdAImmagine = computed(() => {
  return (IdSegno: string) => {
    return elencoSegni.value.find((item) => item.Id === IdSegno)?.Immagine
  }
})
const Polarità = computed(() => {
  let DatiPolarità = ''
  if (Dati.value) {
    const dati = Dati.value as unknown as {
      Segni: { Sole: { Pianeta: { IdSegno: string } } }
    }
    const idpolarita = elencoSegni.value.find(
      (item) => item.Id === dati.Segni.Sole.Pianeta.IdSegno
    )?.Polarità
    const polarita = elencoPolaritàSegni.value.find((item) => item.Id === idpolarita)
    if (polarita) {
      DatiPolarità = "<b>Polarità " + polarita.Nome + '</b><br />' + polarita.Significato + '<br /><br />' + polarita.Discorsivo
    }
  }
  return DatiPolarità
})
const Elemento = computed(() => {
  let Elemento1 = ''
  if (!Dati.value) return Elemento1
  const dati = Dati.value as unknown as {
    Segni: { Sole: { Pianeta: { IdSegno: string } } }
  }
  const idelemento = elencoSegni.value.find(
    (item) => item.Id === dati.Segni.Sole.Pianeta.IdSegno
  )?.Elemento
  const Elemento = elencoElementi.value.find((item) => item.Id === idelemento)
  if (Elemento) {
    Elemento1 = "<b>Elemento " + Elemento.Nome + '</b><br />' + Elemento.Significato + '<br /><br />' + Elemento.Discorsivo
  }
  return Elemento1
})
const Stagione = computed(() => {
  let DatiStagione = ''
  if (Dati.value) {
    const dati = Dati.value as unknown as {
      Segni: { Sole: { Pianeta: { IdSegno: string } } }
    }
    const idquadruplicità = elencoSegni.value.find(
      (item) => item.Id === dati.Segni.Sole.Pianeta.IdSegno
    )?.Quadruplicità
    const IdStagione = elencoQuadruplicitàSegni.value.find(
      (item) => item.Id === idquadruplicità
    )?.IdStagione

    const Stagione = elencoStagioni.value.find((item) => item.Id === IdStagione)
    if (Stagione) {
      //DatiStagione = String(Stagione.Discorsivo ?? '')
      DatiStagione = "<b>Stagione " + Stagione.Nome + '</b><br />' + Stagione.Significato + '<br /><br />' + Stagione.Discorsivo
    }
  }
  return DatiStagione
})
const Natura = computed(() => {
  let DatiNatura = ''
  if (Dati.value) {
    const dati = Dati.value as unknown as {
      Segni: { Sole: { Pianeta: { IdSegno: string } } }
    }
    const idquadruplicità = elencoSegni.value.find(
      (item) => item.Id === dati.Segni.Sole.Pianeta.IdSegno
    )?.Quadruplicità
    const IdNatura = elencoQuadruplicitàSegni.value.find(
      (item) => item.Id === idquadruplicità
    )?.IdNatura
    const Natura = elencoNature.value.find((item) => item.Id === IdNatura)
    //const Segno = elencoSegni.value.find((item) => item.Id === Dati.value.Segni.Sole)?.Nome
    if (Natura) {
      DatiNatura = "<b>Natura " + Natura.Nome + '</b><br />' + Natura.Significato + '<br /><br />' + Natura.Discorsivo
    }
  }
  return DatiNatura
})
const Quadruplicità = computed(() => {
  let quadruplicità = ''
  const dati = Dati.value as unknown as {
    Segni: { Sole: { Pianeta: { IdSegno: string } } }
  }
  const idquadruplicità = elencoSegni.value.find(
    (item) => item.Id === dati.Segni.Sole.Pianeta.IdSegno
  )?.Quadruplicità
  const Quadruplicità = elencoQuadruplicitàSegni.value.find(
    (item) => item.Id === idquadruplicità
  )
  const NaturaNome = elencoNature.value.find(
    (item) => item.Id === Quadruplicità?.IdNatura
  )?.Nome
  const StagioneNome = elencoStagioni.value.find(
    (item) => item.Id === Quadruplicità?.IdStagione
  )?.Nome
  if (Quadruplicità) {
    quadruplicità = "<b>Quadruplicità con stagione " + StagioneNome + ' e Natura ' + NaturaNome + '</b><br />' + Quadruplicità.Significato + '<br /><br />' + Quadruplicità.Discorsivo
  }
  return quadruplicità
})
const Governatore = computed(() => {
  let governatore = ''
  const dati = Dati.value as unknown as {
    Segni: { Sole: { Pianeta: { IdSegno: string } } }
  }
  const NomeSegno = SegnoDaIdANome.value(dati.Segni.Sole.Pianeta.IdSegno)
  const idgovernatore = elencoSegni.value.find(
    (item) => item.Id === dati.Segni.Sole.Pianeta.IdSegno
  )?.Governatore
  const Governatore = elencoGovernatoriSegni.value.find((item) => item.Id === idgovernatore)
  if (Governatore) {
    governatore = '<b>Il pianeta governatore del segno ' + NomeSegno + ' è ' + Governatore.Pianeta + '</b><br />' + Governatore.Significato + '<br /><br />' + Governatore.Discorsivo
  }
  return governatore
})
const Opposto = computed(() => {
  let opposto = ''
  const dati = Dati.value as unknown as {
    Segni: { Sole: { Pianeta: { IdSegno: string } } }
  }
  const NomeSegno = SegnoDaIdANome.value(dati.Segni.Sole.Pianeta.IdSegno)
  const idopposto = elencoSegni.value.find(
    (item) => item.Id === dati.Segni.Sole.Pianeta.IdSegno
  )?.Opposto
  const Opposto = elencoOppostiSegni.value.find((item) => item.Id === idopposto)
  if (Opposto) {
    opposto = "<b>Il segno opposto a " + NomeSegno + " è " + Opposto.Opposto + "</b><br />" + Opposto.Significato + "<br /><br />" + Opposto.Discorsivo
  }
  return opposto
})
const PianetiSiglificto = "In astrologia, i pianeti rappresentano le diverse energie e funzioni della personalità umana: ognuno di essi è associato a un particolare aspetto della vita, come l'identità, le emozioni, il pensiero, l'amore, l'azione e la crescita interiore. La loro posizione nel tema natale contribuisce a delineare il carattere, le inclinazioni, i bisogni e il modo in cui ciascuno vive ed esprime sé stesso nel mondo."
const Pianeta = computed(() => {
  return (IdTiplogia: string) => {
    const Pianeti = elencoPianeti.value.filter((item) => item.IdTipologia === IdTiplogia)
    return Pianeti
  }
})
const PianetaSignificato = computed(() => {
  return (pianeta: (typeof elencoPianeti.value)[number], campo: string) => {
    let Significato = ''
    if (!Dati.value) return Significato
    const pianetaDati = pianeta as unknown as { Nome: string } & Record<string, string>
    const segni = Dati.value.Segni as Record<string, { Pianeta?: { Retrogrado?: boolean } }> | undefined
    if (segni?.[pianetaDati.Nome]?.Pianeta?.Retrogrado) {
      Significato = '' + pianetaDati[campo + 'Retrogrado']
    } else {
      Significato = '' + pianetaDati[campo]
    }
    return Significato
  }
})
const Casa = computed(() => {
  return (pianeta: string) => {
    const segni = Dati.value?.Segni as Record<string, { Casa?: { Id?: string } }> | undefined
    const id = segni?.[pianeta]?.Casa?.Id
    if (id == null) return undefined
    const casa = elencoCase.value.find((item) => item.Id === id)
    return casa?.Significato
  }
})
const PianetaSegno = computed(() => {
  return (pianeta: { Nome: string }, step: string) => {
    const Pianeta = elencoPianeti.value.find((item) => item.Nome === pianeta.Nome)
    if (!Pianeta) return ''
    const segni = Dati.value?.Segni as Record<string, { Pianeta?: { Retrogrado?: boolean; IdSegno?: string } }> | undefined
    const pianetaData = segni?.[pianeta.Nome as string]?.Pianeta
    const Retrogrado = pianetaData?.Retrogrado
    const idSegno = pianetaData?.IdSegno
    const nomesegno = SegnoDaIdANome.value(idSegno ?? '') ?? ''
    let Significato
    switch (step) {
      case 'SignificatoPianeta':
        break
      case 'PianetaNelSegno':
        {
          if (!idSegno) return ''
          const significato = (Pianeta.Segno as Record<string, { Significato: string; SignificatoRetrogrado: string }>)[String(nomesegno)]
        if (Retrogrado) {
            Significato = significato?.SignificatoRetrogrado
          } else {
            Significato = significato?.Significato
          }
        }
        break
      default:
        break
    }
    return Significato
  }
})
const PianetaCasaSegno = computed(() => {
  return (Pianeta: string) => {
    const segni = Dati.value?.Segni as Record<string, {
      Pianeta?: { Id?: string; IdSegno?: string; Retrogrado?: boolean }
      Casa?: { Id?: string; IdSegno?: string }
    }> | undefined
    const segno = segni?.[Pianeta]
    if (!segno?.Pianeta || !segno.Casa) return []

    return elencoPianetiCaseSegni.value.map((item) => {
      if (
        segno.Pianeta!.Id === item.IdPianeta &&
        segno.Pianeta!.IdSegno === item.IdSegnoPianeta &&
        segno.Pianeta!.Retrogrado === item.Retrogrado &&
        segno.Casa!.Id === item.Casa &&
        segno.Casa!.IdSegno === item.IdSegnoCasa
      ) {
        return item.Significato //+ '<br />' + 'In sintesi: ' + item.ParoleChiavi
      } else {
        return null
      }
    })
      .filter((item) => item != null)
  }
})
import '@/TemaNatale/assets/styles/TemaNatale.css'
export { DatiSegno, elencoUtenti, Accesso, Nikname, Password, Errore, Dati, Accedi, CambiUtenti, SegnoDaIdANome, SegnoDaIdAImmagine, Polarità, Elemento, Stagione, Natura, Quadruplicità, Governatore, Opposto, elencoTipologiaPianeti, elencoPianeti, Pianeta, PianetaSignificato, PianetiSiglificto, Casa, PianetaSegno, PianetaCasaSegno }
