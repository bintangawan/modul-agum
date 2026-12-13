import { createRouter, createWebHistory } from 'vue-router'
import UserListView from '../views/UserListView.vue'
import UserDetailView from '../views/UserDetailView.vue'
import UserCreateView from '../views/UserCreateView.vue'
import TaskListView from '../views/TaskListView.vue'
import TaskFormView from '../views/TaskFormView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/users' },
    { path: '/users', component: UserListView },
    { path: '/users/new', component: UserCreateView },
    { path: '/users/:id', component: UserDetailView },
    { path: '/tasks', component: TaskListView },
    { path: '/tasks/new', component: TaskFormView },
    { path: '/tasks/:id/edit', component: TaskFormView },
    { path: '/:pathMatch(.*)*', redirect: '/users' }
  ]
})
