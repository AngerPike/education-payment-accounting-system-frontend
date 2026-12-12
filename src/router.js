import { createRouter, createWebHistory } from 'vue-router';
import StudentsList from './views/StudentsList.vue';
import StudentDetail from './views/StudentDetail.vue';
import Debtors from './views/Debtors.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: StudentsList },
    { path: '/students/:id', component: StudentDetail },
    { path: '/debts', component: Debtors },
  ],
});