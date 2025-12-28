import { createRouter, createWebHistory } from 'vue-router'
import ShouYe from '../views/ShouYe.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ShouYe
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/DengLu.vue')
    },

    {
      path: '/about',
      name: 'about',
      component: () => import('../views/GuanYuWo.vue')
    },
    {
      path: '/about/edit',
      name: 'about-edit',
      component: () => import('../views/GuanYuWoBianJi.vue')
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/LianXi.vue')
    },
    {
      path: '/advice',
      name: 'advice',
      component: () => import('../views/JianYi.vue')
    },
    {
      path: '/minigames',
      name: 'minigames',
      component: () => import('../views/XiaoYouXi.vue')
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../views/XiangMu.vue')
    },
    {
      path: '/projects/add',
      name: 'project-add',
      component: () => import('../views/XiangMuTianJia.vue')
    },
    {
      path: '/projects/edit/:id',
      name: 'project-edit',
      component: () => import('../views/XiangMuBianJi.vue')
    },
    {
      path: '/projects/tuya',
      name: 'tuya',
      component: () => import('../views/TuYa.vue')
    },
    {
      path: '/articles',
      name: 'articles',
      component: () => import('../views/WenZhang.vue')
    },
    {
      path: '/articles/:id',
      name: 'article-detail',
      component: () => import('../views/WenZhangXiangQing.vue')
    },
    {
      path: '/articles/upload',
      name: 'article-upload',
      component: () => import('../views/WenZhangShangChuan.vue')
    },
    {
      path: '/articles/:id/edit',
      name: 'article-edit',
      component: () => import('../views/WenZhangBianJi.vue')
    }
  ]
})

export default router