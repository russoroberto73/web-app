export const LinkWord = [
  {
    path: '/',
    name: 'HomeWord',
    redirect: '/word'
  },
  {
    path: '/word',
    name: 'Word',
    component: () => import('@/Word/views/Word.vue'),
  }
]
