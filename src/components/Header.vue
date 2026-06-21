<template>
  <div class="header">
    <div class="logo">
      <router-link to="/">🍽️ Restaurant App</router-link>
    </div>
    <div class="nav" v-if="!isLoggedIn">
      <router-link to="/sign-up">Sign Up</router-link>
      <router-link to="/login">Login</router-link>
    </div>
    <div class="nav" v-else>
      <router-link to="/">Home</router-link>
      <router-link to="/add">Add Restaurant</router-link>
      <button @click="logout" class="logout-btn">Logout</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      isLoggedIn: false
    }
  },
  mounted() {
    this.checkLogin()
  },
  watch: {
    '$route'() {
      this.checkLogin()
    }
  },
  methods: {
    checkLogin() {
      let user = localStorage.getItem('user-info')
      this.isLoggedIn = !!user
    },
    logout() {
      localStorage.removeItem('user-info')
      this.isLoggedIn = false
      this.$router.push({ name: 'Login' })
    }
  }
}
</script>

<style scoped>
.header {
  background-color: #333;
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo a {
  color: #fff;
  font-size: 22px;
  text-decoration: none;
  font-weight: bold;
}

.nav a {
  color: #fff;
  text-decoration: none;
  margin-left: 20px;
  font-size: 16px;
}

.nav a:hover {
  color: #f0c040;
}

.logout-btn {
  margin-left: 20px;
  padding: 8px 16px;
  background-color: #e74c3c;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.logout-btn:hover {
  background-color: #c0392b;
}
</style>
