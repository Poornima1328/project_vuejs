import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import SignUp from '../components/SignUp.vue'
import Login from '../components/Login.vue'
import AddRestaurant from '../components/AddRestaurant.vue'
import UpdateRestaurant from '../components/UpdateRestaurant.vue'

const routes = [
  { path: '/', component: Home, name: 'Home' },
  { path: '/sign-up', component: SignUp, name: 'SignUp' },
  { path: '/login', component: Login, name: 'Login' },
  { path: '/add', component: AddRestaurant, name: 'AddRestaurant' },
  { path: '/update/:id', component: UpdateRestaurant, name: 'UpdateRestaurant' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
