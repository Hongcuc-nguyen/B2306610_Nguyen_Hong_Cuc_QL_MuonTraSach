import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue') 
    },
    {
     path: '/admin',
     name: 'admin',
     component: () => import('../views/AdminDashboard.vue')
   },
   {
    path: '/admin/sach',
    name: 'admin-books',
    component: () => import('../views/AdminBooks.vue')
    },
    {
    path: '/admin/docgia',
    name: 'admin-readers',
    component: () => import('../views/AdminReaders.vue')
    },
    {
    path: '/admin/muon',
    name: 'admin-borrow',
    component: () => import('../views/AdminBorrow.vue')
    },
    {
    path: '/admin/nxb',
    name: 'admin-publishers',
    component: () => import('../views/AdminPublishers.vue')
    },
    { path: '/user-login', component: () => import('../views/UserLogin.vue') },
    { path: '/user-history', component: () => import('../views/UserHistory.vue') },
    {
      path: '/admin/nhanvien',
      name: 'admin-employees',
      component: () => import('../views/AdminEmployees.vue')
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/About.vue')
    }
  ]
})

export default router