import type { RouteRecordRaw } from 'vue-router'
export const LinkParlino: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'homeparlino',
    redirect: '/prodotto',
    children: [
      {
        path: 'prodotto',
        name: 'prodotto',
        component: () => import('@/Parlino/views/prodotto/Prodotto.vue')
      },
      {
        path: 'ideatore',
        name: 'ideatore',
        component: () => import('@/Parlino/views/ideatore/Ideatore.vue')
      },
      {
        path: 'sondaggio',
        name: 'sondaggio',
        component: () => import('@/Parlino/views/sondaggio/Sondaggio.vue')
      },
      {
        path: 'funzioniavanzate',
        name: 'funzioniavanzate',
        component: () => import('@/Parlino/views/funzioniavanzate/FunzioniAvanzate.vue')
      }
    ]
  },
]
