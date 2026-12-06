import { createRouter, createWebHistory } from 'vue-router'
import { getDomainArea } from '@/config/domini'
const Area = getDomainArea()
console.log(Area)
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...(Array.isArray(Area.Links) ? Area.Links : []),
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/404.vue'),
    },
  ],
})

export default router
