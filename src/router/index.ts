import { createRouter, createWebHistory } from 'vue-router'

const hostname = window.location.hostname
/*const LinkBase = {
  path: '/',
  name: 'home',
  component:
    hostname === 'admin.russoroberto73.it'
      ? () => import('../views/HomeAdmin.vue')
      : hostname === 'parlino.russoroberto73.it'
        ? () => import('../views/HomeParlino.vue')
        : hostname === 'test.russoroberto73.it'
          ? () => import('../views/HomeTest.vue')
          : () => import('../views/Home.vue'),
}
*/
import { LinkVetrina } from './vetrina.routers'
import { LinkTest } from './test.routes'
import { LinkWord } from './word.routes'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...(hostname === 'russoroberto73.it' || hostname === 'sv.russoroberto73.it' ? LinkVetrina : []),
    ...(hostname === 'test.russoroberto73.it' || hostname === 'sv.test.russoroberto73.it' ? LinkTest : []),
    ...(hostname === 'word.russoroberto73.it' || hostname === 'sv.word.russoroberto73.it' ? LinkWord : []),
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/404.vue'),
    },
  ],
})

export default router
