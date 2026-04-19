import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/Register.vue'
import ClientesView from '../views/ClientesView.vue'
import CasosView from '../views/CasosView.vue'
import CasoDetalleView from '../views/CasoDetalleView.vue'
import MainLayout from '../layouts/MainLayout.vue'

//para la funcion auth
const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

const routes = [
  {
    path: '/',
    component: LoginView
  },
  {
    path: '/register',
    component: RegisterView
  },
  {
    path: '/',
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: 'clientes',
        component: ClientesView,
        meta: { requiresAuth: true }
      },
      {
        path: 'casos',
        component: CasosView,
        meta: { requiresAuth: true }
      },
      {
        path: 'casos/:id',
        component: CasoDetalleView,
        meta: { requiresAuth: true }
      }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {

  // evitar entrar al login si ya está logueada
  if (to.path === "/" && isAuthenticated()) {
    next("/clientes");
  }

  // rutas protegidas
  else if (to.meta.requiresAuth && !isAuthenticated()) {
    next("/");
  }

  else {
    next();
  }
});

export default router;

