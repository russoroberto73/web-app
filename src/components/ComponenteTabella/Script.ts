import { Use } from './stores/CostruisciTabella.module'
import { ref, computed } from 'vue'
const TestModificaElimina = ref('')
const ArrayIdEliminazione = ref<string[]>([])
/*type PiniaProps = {
  Elimina: (id: string | undefined) => Promise<unknown>
  Aggiungi: (data: Record<string, unknown>) => Promise<unknown>
  Aggiorna: (data: Record<string, unknown>) => Promise<unknown>
  getElenco: Record<string, unknown>[]
}
*/
export function mymixin(props: any) {
  const IdAggiungiModificaElimina = ref('')
  const Obj = ref()
  const ConvertiDataInglese = (Data: string) => {
    let tmp = ''
    if (Data) {
      const gg = Data.substring(8, 10)
      const mm = Data.substring(5, 7)
      const aaaa = Data.substring(0, 4)
      tmp = gg + '-' + mm + '-' + aaaa
    }
    return tmp
  }
  const Intestazione = computed(() => {
    const tmp: object[] = []
    const items = props.items as Record<string, { Etichetta?: string }>[]
    if (items) {
      Object.entries(items).forEach(([item, row]) => {
        if (parseInt(item) === 0) {
          if (!row) return
          Object.keys(row).forEach((iteminterno, index) => {
            if (TestModificaElimina.value === 'E' && index === 1) {
              tmp.push({ Campo: 'Eliminazione', Etichetta: 'Eliminazione' })
            }
            const Etichetta = row[iteminterno]?.Etichetta
            tmp.push({ Campo: iteminterno, Etichetta: Etichetta ? Etichetta : iteminterno })
          })
        }
      })
    }
    return tmp
  })

  const CheckGruppoDaEliminare = computed(() => {
    let tmp = false
    ArrayIdEliminazione.value.forEach((item) => {
      if (item) {
        tmp = true
      }
    })
    return tmp
  })

  const EliminaGruppo = () => {
    //console.log('eliminagruppo', ArrayIdEliminazione.value)
    TestModificaElimina.value = 'M'
    IdAggiungiModificaElimina.value = ''
    ArrayIdEliminazione.value.forEach((item) => {
      if (item) {
        //console.log('eliminagruppo', item)
        props.pinia.Elimina(item)
      }
    })
    ArrayIdEliminazione.value = []
  }

  const BTNAzione = (param: { Tipo: string; Id: string | undefined }) => {
    let ObjTrovato: Record<string, { Visibile: string; Value: string }>
    const NuovoObj: { [key: string]: string } = {}
    if (param.Id && param.Id.length > 1) {
      ObjTrovato = (props.getElenco as Record<string, { Visibile: string; Value: string }>[]).find(
        (item) => item.Id?.Value === param.Id,
      )!
      //console.log('objtrovato', ObjTrovato)
      Object.keys(ObjTrovato).forEach((item) => {
        const valore = ObjTrovato[item]
        if (valore === undefined) return
        if (valore.Visibile === 'hidden' && valore.Value === '') {
          NuovoObj[item] = '#'
        } else {
          NuovoObj[item] = valore.Value
        }
      })
      if (param.Tipo != 'Salva') {
        Obj.value = NuovoObj
        Use().Assegna(NuovoObj)
      }
    }
    if (param.Tipo === 'AbilitaAggiungi') {
      //console.log('abilitaaggiungi')
      const OggettoKeyValue: { [key: string]: string } = {}
      const ProssimoElemento = props.ProssimoElemento as Record<string, { Prossimo: string }>
      Object.keys(ProssimoElemento)
        .map((item) => {
          const elemento = ProssimoElemento[item]
          return elemento ? { [item]: elemento.Prossimo } : {}
        })
        .forEach((item) => {
          Object.assign(OggettoKeyValue, item)
        })
      Obj.value = JSON.parse(JSON.stringify(OggettoKeyValue))
      Use().Assegna(JSON.parse(JSON.stringify(OggettoKeyValue)))
    }
    //console.log('BTNAzione', param)
    switch (param.Tipo) {
      case 'AbilitaAggiungi':
        TestModificaElimina.value = 'I'
        IdAggiungiModificaElimina.value = '0'
        ArrayIdEliminazione.value = []
        break
      case 'AbilitaModifica':
        TestModificaElimina.value = 'M'
        IdAggiungiModificaElimina.value = param.Id!
        ArrayIdEliminazione.value = []
        break
      case 'AbilitaElimina':
        TestModificaElimina.value = 'E'
        IdAggiungiModificaElimina.value = param.Id!
        ArrayIdEliminazione.value[0] = param.Id!
        setTimeout(() => {
          const element = document.getElementById(param.Id!) as HTMLInputElement
          if (element) {
            element.checked = true
            element.disabled = true
          }
        }, 0)
        break
      case 'EliminaDefinitivamente':
        props.pinia.Elimina(param.Id).then(() => AzzeraAzione())
        break
      case 'Salva':
        if (Use().ObjStore['Nessuno']) {
          props.pinia.Aggiungi(Use().ObjStore).then(() => AzzeraAzione())
        } else {
          Object.keys(Use().ObjStore).forEach((item) => {
            if (Use().ObjStore[item] === '#') {
              Use().ObjStore[item] = ''
            }
          })
          //console.log('salva', Use().ObjStore)
          if (Obj.value.Id != '0') {
            props.pinia.Aggiorna(Use().ObjStore).then(() => {
              //console.log(ObjTrovato.Id.Value, props.items[0])
              AzzeraAzione()
              Use().ObjStore = {}
            })
          } else {
            props.pinia.Aggiungi(Use().ObjStore).then(() => {
              AzzeraAzione()
              Use().ObjStore = {}
            })
          }
        }
      case 'Annulla':
        AzzeraAzione()
        break
      default:
        break
    }
    //console.log('BTNAzione', param, TestModificaElimina.value, IdAggiungiModificaElimina.value)
  }

  const AggiungiRecord = (obj: Record<string, { Value: string }>, index: number) => {
    const abc: { [x: string]: unknown } = {}
    console.log('aggiungi record', obj, index)
    Object.keys(obj).forEach((item) => {
      abc[item] = obj[item]?.Value
    })

    if (Use().IdCategoriaNuovoMovimento[index]) {
      abc['IdCategoria'] = Use().IdCategoriaNuovoMovimento[index]
    }
    console.log('aggiungi', abc)
    props.pinia.Aggiungi(abc).then(() => AzzeraAzione())
  }
  const VerificaEsiste = (
    objdainserire: Record<
      string,
      { Array?: boolean; ControllaIntervallo?: number; Type?: string; Value?: string | number }
    >,
  ) => {
    let Esiste = false
    let CampoDaEscludere = ''
    Object.keys(objdainserire).forEach((item) => {
      if (objdainserire[item]?.Array) {
        CampoDaEscludere = item
      }
    })
    let etichetta = ''
    let DataIniziale: Date | number = 0
    let DataFinale: Date | number = 0
    let Range: Array<Record<string, unknown>> = []
    Object.keys(objdainserire).forEach((item) => {
      if (objdainserire[item]?.ControllaIntervallo) {
        if (objdainserire[item].Type === 'date') {
          const value = objdainserire[item].Value
          if (value !== undefined) {
            etichetta = item
            const DataMovimentoDaVerificare = new Date(value)
            DataIniziale = new Date(DataMovimentoDaVerificare)
            DataIniziale.setDate(DataIniziale.getDate() - objdainserire[item].ControllaIntervallo)
            DataFinale = new Date(DataMovimentoDaVerificare)
            DataFinale.setDate(DataFinale.getDate() + objdainserire[item].ControllaIntervallo)
          }
        }
        Range = props.pinia.getElenco.filter((itemp: { [key: string]: unknown }) => {
          const Data = new Date(Data_ggmmaaaa_aaaammgg(itemp[etichetta])).getTime()
          if (Data > Number(DataIniziale) && Data < Number(DataFinale)) {
            return true
          }
        })
      }
    })
    const Data_ggmmaaaa_aaaammgg = (data: unknown) => {
      if (typeof data === 'string') {
        const parts = data.split('-')
        if (parts.length === 3) {
          return `${parts[2]}-${parts[1]}-${parts[0]}`
        }
      }
      return ''
    }
    Range.forEach((element) => {
      const trovato: boolean[] = []
      let n = 0
      Object.keys(objdainserire).forEach((item) => {
        if (item != 'Id' && item != etichetta && item != CampoDaEscludere) {
          n++
          if (element[item] === objdainserire[item]?.Value) {
            trovato.push(true)
          } else {
            trovato.push(false)
          }
        }
      })
      let conta = 0
      trovato.forEach((it) => {
        if (it) {
          conta++
        }
      })
      if (n === conta) {
        Esiste = true
      }
    })
    return Esiste ? 'BTNDisabilitato' : 'BTNSalva'
  }

  const AzzeraAzione = () => {
    IdAggiungiModificaElimina.value = ''
    TestModificaElimina.value = 'M'
  }
  const ClassRiga = computed(() => {
    return (item: unknown) => {
      return IdAggiungiModificaElimina.value === item
        ? TestModificaElimina.value === 'E'
          ? 'FaseDiElimina'
          : 'FaseDiModifica'
        : typeof item === 'string' && ArrayIdEliminazione.value.includes(item)
          ? 'FaseDiElimina'
          : ''
    }
  })

  const ValidareCampi = computed(() => {
    let tmp = false
    const buffer: string[] = []
    const campi =
      (
        props['items'] as Record<
          string,
          { Valido?: boolean; Type?: string; Controlla2Campi?: boolean }
        >[]
      )[0] ?? {}
    Object.keys(campi).forEach((item) => {
      const campo = campi[item]
      if (campo?.Valido) {
        if (!Use().ObjStore[item] || Use().ObjStore[item] === '') {
          tmp = true
        }
        if (campo.Type === 'select') {
          if (Use().ObjStore[item] === 'Tabella vuota') {
            tmp = true
          }
        }
      }
      if (campo?.Controlla2Campi) {
        buffer.push(Use().ObjStore[item] ? Use().ObjStore[item] : '0')
      }
    })
    if (buffer.length > 0) {
      if (!tmp) {
        if (
          (parseInt(buffer[0] ?? '') === 0 && parseInt(buffer[1] ?? '') != 0) ||
          (parseInt(buffer[0] ?? '') != 0 && parseInt(buffer[1] ?? '') === 0)
        ) {
        } else {
          tmp = true
        }
      }
    }
    return tmp
  })

  const AbilitaCampo = (item: unknown, n: number) => {
    if (Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]!] === '#') {
      Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]!] = ''
    } /*else {
      Use().ObjStore[Object.keys(Use().ItemsStore[0])[n]] = ''
    } */
  }
  const VerificaEliminazione = computed(() => {
    return (Id: string) => {
      let tmp = false
      if (props.piniaverifica) {
        tmp = props.piniaverifica.getVerifica(Id)
      }
      return tmp
    }
  })

  const AssegnaValoreCombo = (event: Event, nonso: unknown, index: number = 0) => {
    console.log(index)
    Use().IdCategoriaNuovoMovimento[index] = (event.target as HTMLSelectElement).value
  }

  const IdComboNome = (obj: { Array?: { value: unknown; text: string }[]; Value?: unknown }) => {
    const elemento = obj.Array?.find((item) => item.value === obj.Value)
    return elemento ? elemento.text : ''
  }

  const ControllaCampoSoloInserimento = (item: Record<string, { Value?: unknown }>) => {
    return !item[Object.keys(item)[6]!]?.Value
  }

  const CheckFiltro = (Intestazione: Record<string, { Filtro?: boolean; Etichetta?: string }>) => {
    const tmp: string[] = []
    if (Intestazione) {
      Object.keys(Intestazione).forEach((item) => {
        if (Intestazione[item]!.Filtro) {
          if (Intestazione[item]!.Etichetta) {
            tmp.push(Intestazione[item]!.Etichetta)
          } else {
            tmp.push(item)
          }
        }
      })
    }
    return tmp
  }
  const Filtro = ref<{ Nome: string; Valore: string }[]>([])
  const BoolFiltro = (
    item: Record<string, unknown>,
    boolf: { Nome: string; Valore: string }[],
    pross?: Record<string, { Record?: { Dati?: Record<string, unknown>[] } }>,
  ) => {
    let tmp = true
    if (boolf)
      boolf.forEach((itemfiltro) => {
        if (itemfiltro && itemfiltro.Valore !== '') {
          const record = pross?.[itemfiltro.Nome]?.Record
          if (record) {
            const tr = (record.Dati ?? []).filter((row) => {
              const campo3 = row['Campo3']
              return (
                typeof campo3 === 'string' &&
                campo3.substr(0, itemfiltro.Valore.length) === itemfiltro.Valore
              )
            })
            tmp = tmp && tr.some((trItem) => trItem['Id'] === item[itemfiltro.Nome])
          } else {
            const valore = item[itemfiltro.Nome]
            tmp =
              tmp &&
              typeof valore === 'string' &&
              valore.substr(0, itemfiltro.Valore.length) === itemfiltro.Valore
          }
        }
      })
    return tmp
  }

  /////////////////
  const formatEuro = (amount: number): string => {
    let numreturn: string = new Intl.NumberFormat('it-IT', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
    numreturn = numreturn === 'NaN' ? '' : numreturn
    return numreturn
  }
  const DatiCombo = (
    dati: Record<string, unknown>[],
    elemento: number[] | undefined,
    label: string,
  ): { text: string; value: unknown }[] => {
    let ArrayTmp: { text: string; value: unknown }[] = []
    let Stringa = ''
    if (elemento) {
      dati.forEach((record) => {
        elemento.forEach((elementIndex) => {
          const Campo = Object.keys(dati[0] ?? {})[elementIndex]
          Stringa += String(Campo === undefined ? undefined : record[Campo]) + ' '
        })
        ArrayTmp.push({
          text: Stringa,
          value: record['Id'],
        })
        Stringa = ''
      })
    }
    ArrayTmp = ArrayTmp.sort((a, b) => {
      if (a.text < b.text) {
        return -1
      } else if (a.text > b.text) {
        return 1
      }
      return 0
    })
    return [{ text: label, value: 'Tabella vuota' }, ...ArrayTmp]
  }

  const OrdinamentoColonna = (
    elemento: number,
    array: Record<string, { Value: string | number }>[],
  ) => {
    if (elemento === 0) return array

    return [...array].sort((a, b) => {
      const chiave = Object.keys(a)[elemento]
      if (chiave === undefined) return 0

      const aValue = a[chiave]?.Value
      const bValue = b[chiave]?.Value

      if (aValue === undefined || bValue === undefined) return 0

      if (aValue < bValue) return -1
      if (aValue > bValue) return 1
      return 0
    })
  }
  return {
    Intestazione,
    IdAggiungiModificaElimina,
    TestModificaElimina,
    Obj,
    ConvertiDataInglese,
    BTNAzione,
    ClassRiga,
    ValidareCampi,
    AbilitaCampo,
    VerificaEliminazione,
    VerificaEsiste,
    AssegnaValoreCombo,
    IdComboNome,
    AggiungiRecord,
    ControllaCampoSoloInserimento,
    ///////////////////
    formatEuro,
    DatiCombo,
    OrdinamentoColonna,
    CheckFiltro,
    Filtro,
    BoolFiltro,
    ArrayIdEliminazione,
    CheckGruppoDaEliminare,
    EliminaGruppo,
  }
}
