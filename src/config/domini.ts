import VetrinaApp from '@/Vetrina/views/App/AppVetrina.vue'
import TestApp from '@/AppTest.vue'
import WordApp from '@/Word/AppWord.vue'
const getDomainArea = () => {
  const hostname = window.location.hostname
  const Dominio = 'russoroberto73.it'
  const Compoenti = [
    { Nome: 'Admin', Hostname: `admin.${Dominio}`, Componente: VetrinaApp },
    { Nome: 'Parlino', Hostname: `parlino.${Dominio}`, Componente: VetrinaApp },
    { Nome: 'Test', Hostname: `test.${Dominio}`, Componente: TestApp },
    { Nome: 'word', Hostname: `word.${Dominio}`, Componente: WordApp },
  ]
  const Area = Compoenti.find(
    (componente) =>
      componente.Hostname === hostname ||
      `sv.${componente.Hostname}` === hostname ||
      `www.${componente.Hostname}` === hostname,
  )
  document.title = Area?.Nome ?? 'Russo Roberto'
  return Area ? Area : { Nome: 'Russo Roberto', Hostname: '', Componente: VetrinaApp }
}
export { getDomainArea }
