import { createRouter, createWebHistory } from 'vue-router'
import Inicio from './views/Inicio.vue'
import Agenda from './views/Agenda.vue'
import Contacto from './views/Contacto.vue'

const routes = [
  { path: '/', component: Inicio },
  { path: '/agenda', component: Agenda },
  { path: '/contacto', component: Contacto }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router