import { createRouter, createWebHistory } from 'vue-router'
import Mahasiswa from '@/views/Mahasiswa.vue'
import PostMahasiswa from '@/components/PostMahasiswa.vue'

// Define routes
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Mahasiswa,
    meta: {
      title: 'Manajemen Mahasiswa'
    }
  },
  {
    path: '/posts',
    name: 'Posts',
    component: PostMahasiswa,
    meta: {
      title: 'Data dari API'
    }
  }
]

// Create router instance
const router = createRouter({
  history: createWebHistory(),
  routes
})

// Update document title based on route
router.beforeEach((to, from, next) => {
  document.title = to.meta.title 
    ? `${to.meta.title} - Politeknik Gajah Tunggal`
    : 'Politeknik Gajah Tunggal'
  next()
})

export default router