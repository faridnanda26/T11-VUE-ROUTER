import { createRouter, createWebHistory } from 'vue-router'
import DaftarMenuView from '../views/DaftarMenuView.vue'
import TambahMenuView from '../views/TambahMenuView.vue'
import DetailMenuView from '../views/DetailMenuView.vue'
import EditMenuView from '../views/EditMenuView.vue'
import TentangView from '../views/TentangView.vue'
import NotFoundView from '../views/NotFoundView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: DaftarMenuView },
    { path: '/tambah', component: TambahMenuView },
    { path: '/tentang', component: TentangView },
    { path: '/menu/:id', component: DetailMenuView },
    { path: '/menu/:id/edit', component: EditMenuView },
    { path: '/:pathMatch(.*)*', component: NotFoundView },
  ],
})