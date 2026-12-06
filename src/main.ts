import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { getDomainArea } from './config/domini'
import App from './App.vue'
import router from './router'
import '@/assets/styles/main.css'
getDomainArea()
import Rtable from '@/components/ComponenteTabella/CostruisciTabella.vue'

const app = createApp(App)
app.component('Rtable', Rtable)

app.use(createPinia())
app.use(router)

app.mount('#app')
