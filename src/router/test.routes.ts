export const LinkTest = [
  {
    path: '/',
    name: 'HomeTest',
    component: () => import('@/Test/views/Tabella.vue'),
  },
  {
    path: '/tabella',
    name: 'Tabella',
    component: () => import('@/Test/views/Tabella.vue'),
  }
]
