import { createRouter, createWebHistory } from 'vue-router'

import ListaChamados from '../pages/ListaChamados.vue'
import DetalhesChamado from '../pages/DetalhesChamado.vue'
import NovoChamado from '../pages/NovoChamado.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/chamados'
    },
    {
      path: '/chamados',
      component: ListaChamados
    },
    {
      path: '/chamados/novo',
      component: NovoChamado
    },
    {
      path: '/chamados/:id',
      component: DetalhesChamado
    }
  ]
})

export default router