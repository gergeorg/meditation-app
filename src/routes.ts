import { createRouter, createWebHistory } from 'vue-router';

export const router = createRouter({
  routes: [
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('./views/NotFoundView.vue')
    },
    {
      path: '/',
      component: () => import('./views/IndexView.vue')
    },
    {
      path: '/auth',
      component: () => import('./views/AuthView.vue')
    },
    {
      path: '/main',
      component: () => import('./views/MainView.vue'),

      children: [
        {
          path: '/stat',
          component: () => import('./views/StatView.vue'),
          name: 'stat',
        },
        {
          path: '',
          component: () => import('./views/MeditationView.vue'),
          name: 'main',
        },
      ]
    },
  ],
  history: createWebHistory(),
})
