/**
 * 路由表
 */

export const AppRoutes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/home/home.vue')
  },
  {
    path: '/editNote',
    name: 'editNote',
    component: () => import('../views/editNote/editNote.vue')
  },
  {
    path: '/setting',
    name: 'setting',
    component: () => import('../views/setting/setting.vue')
  }
]
