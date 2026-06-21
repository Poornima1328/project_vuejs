<template>
  <div class="add-restaurant">
    <h1>Add Restaurant</h1>
    <div class="form-container">
      <input type="text" v-model="name" placeholder="Restaurant Name" />
      <input type="text" v-model="address" placeholder="Address" />
      <input type="text" v-model="contact" placeholder="Contact Number" />
      <textarea v-model="description" placeholder="Description"></textarea>
      <button @click="addRestaurant">Add Restaurant</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AddRestaurant',
  data() {
    return {
      name: '',
      address: '',
      contact: '',
      description: ''
    }
  },
  mounted() {
    let user = localStorage.getItem('user-info')
    if (!user) {
      this.$router.push({ name: 'Login' })
    }
  },
  methods: {
    async addRestaurant() {
      if (!this.name || !this.address || !this.contact || !this.description) {
        alert('Please fill in all fields')
        return
      }
      let result = await fetch('/api/restaurants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: this.name,
          address: this.address,
          contact: this.contact,
          description: this.description
        })
      })
      if (result.ok) {
        alert('Restaurant added successfully!')
        this.$router.push({ name: 'Home' })
      }
    }
  }
}
</script>

<style scoped>
.add-restaurant {
  max-width: 500px;
  margin: 60px auto;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.add-restaurant h1 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.form-container {
  display: flex;
  flex-direction: column;
}

.form-container input,
.form-container textarea {
  padding: 12px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.form-container textarea {
  min-height: 100px;
  resize: vertical;
}

.form-container input:focus,
.form-container textarea:focus {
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
</style>
