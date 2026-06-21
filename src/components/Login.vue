<template>
  <div class="login">
    <h1>Login</h1>
    <div class="form-container">
      <input type="email" v-model="email" placeholder="Enter Email" />
      <input type="password" v-model="password" placeholder="Enter Password" />
      <button @click="login">Login</button>
      <p class="signup-link">
        Don't have an account? <router-link to="/sign-up">Sign Up</router-link>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      email: '',
      password: ''
    }
  },
  mounted() {
    let user = localStorage.getItem('user-info')
    if (user) {
      this.$router.push({ name: 'Home' })
    }
  },
  methods: {
    async login() {
      if (!this.email || !this.password) {
        alert('Please fill in all fields')
        return
      }
      let result = await fetch(`/api/users?email=${this.email}&password=${this.password}`)
      result = await result.json()
      if (result.length > 0) {
        localStorage.setItem('user-info', JSON.stringify(result[0]))
        this.$router.push({ name: 'Home' })
      } else {
        alert('Invalid credentials. Please try again.')
      }
    }
  }
}
</script>

<style scoped>
.login {
  max-width: 400px;
  margin: 60px auto;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.login h1 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.form-container {
  display: flex;
  flex-direction: column;
}

.form-container input {
  padding: 12px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.form-container input:focus {
  outline: none;
  border-color: #333;
}

.form-container button {
  padding: 12px;
  background-color: #333;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}

.form-container button:hover {
  background-color: #555;
}

.signup-link {
  text-align: center;
  margin-top: 15px;
  color: #666;
}

.signup-link a {
  color: #333;
  font-weight: bold;
}
</style>
