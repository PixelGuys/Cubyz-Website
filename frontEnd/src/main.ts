//import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'


import { createMemoryHistory, createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import DefaultLayout from './layouts/DefaultLayout.vue'
import WikiLayout from './layouts/WikiLayout.vue'


const routes = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      { path: '', component:            () => import("./pages/Index.vue") },
      { path: 'information', component: () => import("./pages/information.vue") },
      { path: 'addons', component:      () => import("./pages/addons.vue") },
      { path: 'addonNew', component:    () => import("./pages/addonNew.vue") },
      { path: 'servers', component:     () => import("./pages/servers.vue") },
      { path: 'serverAdd', component:     () => import("./pages/serverAdd.vue") },
      { path: 'blog', component:        () => import("./pages/blog.vue") },
      { path: 'forum', component:       () => import("./pages/forum.vue") },
    ]
  },
  {
    path: '/wiki',
    component: WikiLayout,
    children: [
      {
        path: 'blocks/:pathMatch(.*)*', component: () => import('./wikiPages/blocks.vue')
      },
      {
        path: 'tags/:pathMatch(.*)*', component: () => import('./wikiPages/tags.vue')
      },
      {
        path: 'list/:pathMatch(.*)*', component: () => import('./wikiPages/list.vue')
      },
      { 
        path: '', component: () => import("./wikiPages/wiki.vue"),
      }
    ]
  },
  { 
    path: '/:pathMatch(.*)*', name: 'NotFound', component: DefaultLayout ,
    children: [
      { 
        path: '', component: () => import("./pages/error404.vue")  
      }
    ]
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

const headNavigationPages = [
  {path:"/",           name:"Home"},
  {path:"/forum",      name:"Forum"},
  {path:"/information",name:"Information"},
  {path:"/addons",     name:"Addons"},
  {path:"/servers",    name:"Servers"},
  {path:"/serverAdd",  name:"ServerAdd"},
  {path:"/blog",       name:"Blog"},
  {path:"/wiki",       name:"Wiki"},
]

createApp(App)
  .use(router)
  .provide("headNavigationPages",headNavigationPages)
  .mount('#app')