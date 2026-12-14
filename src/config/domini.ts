import VetrinaApp from '@/Vetrina/views/App/AppVetrina.vue'
import TestApp from '@/views/HomeTest.vue'
import WordApp from '@/views/HomeWord.vue'
import ParlinoApp from '@/views/HomeParlino.vue'
import TemaNataleApp from '@/views/HomeTemaNatale.vue'
import { LinkVetrina } from '@/router/vetrina.router'
import { LinkTest } from '@/router/test.router'
import { LinkWord } from '@/router/word.router'
import { LinkTemaNatale } from '@/router/TemaNatale.router'
import { LinkParlino } from '@/router/parlino.router'

const getDomainArea = () => {
  const hostname = window.location.hostname
  const Dominio = 'russoroberto73.it'
  const Componenti = [
    { Nome: 'Admin', Hostname: `admin.${Dominio}`, Componente: VetrinaApp, Links: {} },
    { Nome: 'Parlino', Hostname: `parlino.${Dominio}`, Componente: ParlinoApp, Links: LinkParlino },
    { Nome: 'Test', Hostname: `test.${Dominio}`, Componente: TestApp, Links: LinkTest },
    { Nome: 'Word', Hostname: `word.${Dominio}`, Componente: WordApp, Links: LinkWord },
    { Nome: 'TemaNatale', Hostname: `temanatale.${Dominio}`, Componente: TemaNataleApp, Links: LinkTemaNatale }
  ]
  const Area = Componenti.find(
    (componente) =>
      componente.Hostname === hostname ||
      `sv.${componente.Hostname}` === hostname ||
      `www.${componente.Hostname}` === hostname,
  )
  document.title = Area?.Nome ?? 'Russo Roberto'
  return Area ? Area : { Nome: 'Russo Roberto', Hostname: '', Componente: VetrinaApp, Links: LinkVetrina }
}
export { getDomainArea }
