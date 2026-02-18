import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/ProductList.vue'),
    meta: { title: 'Produtos' }
  },
  {
    path: '/produto/:id',
    name: 'product',
    component: () => import('@/views/ProductDetail.vue'),
    meta: { title: 'Detalhes do produto' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: 'Página não encontrada' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  if (to.meta.title) {
    document.title = `${to.meta.title} | Dimendes`
  }
})

export default router
