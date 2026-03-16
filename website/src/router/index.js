import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import PrivacyPolicy from '../components/PrivacyPolicy.vue'
import AdminLayout from '../views/admin/AdminLayout.vue'
import AdminLogin from '../views/admin/Login.vue'
import AdminDashboard from '../views/admin/Dashboard.vue'
import AdminSections from '../views/admin/Sections.vue'
import AdminMessages from '../views/admin/Messages.vue'
import AdminExperts from '../views/admin/Experts.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/policy',
    name: 'PrivacyPolicy',
    component: PrivacyPolicy
  },
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: AdminLogin
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'AdminDashboard',
        component: AdminDashboard
      },
      {
        path: 'sections',
        name: 'AdminSections',
        component: AdminSections
      },
      {
        path: 'messages',
        name: 'AdminMessages',
        component: AdminMessages
      },
      {
        path: 'experts',
        name: 'AdminExperts',
        component: AdminExperts
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0 }
  }
})

// Authentication Guard
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('adminToken');
  
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!token) {
      next('/admin/login')
    } else {
      next()
    }
  } else {
    // Prevent logged in users from seeing the login page again
    if (to.path === '/admin/login' && token) {
      next('/admin')
    } else {
      next()
    }
  }
})

export default router
