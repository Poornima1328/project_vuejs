<template>
  <div class="home">
    <h1>Restaurant List</h1>
    <div class="search-bar">
      <input type="text" v-model="searchQuery" placeholder="Search restaurants..." @input="searchRestaurants" />
    </div>
    <div v-if="restaurants.length === 0" class="no-data">
      <p>No restaurants found.</p>
    </div>
    <table v-else class="restaurant-table">
      <thead>
        <tr>
          <th>S.No</th>
          <th>Name</th>
          <th>Address</th>
          <th>Contact</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(restaurant, index) in restaurants" :key="restaurant.id">
          <td>{{ index + 1 }}</td>
          <td>{{ restaurant.name }}</td>
          <td>{{ restaurant.address }}</td>
          <td>{{ restaurant.contact }}</td>
          <td>{{ restaurant.description }}</td>
          <td class="actions">
            <button class="edit-btn" @click="editRestaurant(restaurant.id)">Edit</button>
            <button class="delete-btn" @click="deleteRestaurant(restaurant.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      restaurants: [],
      searchQuery: ''
    }
  },
  async mounted() {
    let user = localStorage.getItem('user-info')
    if (!user) {
      this.$router.push({ name: 'Login' })
      return
    }
    await this.getRestaurants()
  },
  methods: {
    async getRestaurants() {
      let result = await fetch('/api/restaurants')
      this.restaurants = await result.json()
    },
    async deleteRestaurant(id) {
      if (confirm('Are you sure you want to delete this restaurant?')) {
        await fetch(`/api/restaurants/${id}`, {
          method: 'DELETE'
        })
        await this.getRestaurants()
      }
    },
    editRestaurant(id) {
      this.$router.push({ name: 'UpdateRestaurant', params: { id } })
    },
    async searchRestaurants() {
      if (this.searchQuery) {
        let result = await fetch(`/api/restaurants?q=${this.searchQuery}`)
        this.restaurants = await result.json()
      } else {
        await this.getRestaurants()
      }
    }
  }
}
</script>

<style scoped>
.home {
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
}

.home h1 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.search-bar {
  margin-bottom: 20px;
}

.search-bar input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.search-bar input:focus {
  outline: none;
  border-color: #333;
}

.no-data {
  text-align: center;
  color: #666;
  font-size: 18px;
  margin-top: 40px;
}

.restaurant-table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.restaurant-table th,
.restaurant-table td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.restaurant-table th {
  background-color: #333;
  color: #fff;
  font-weight: bold;
}

.restaurant-table tr:hover {
  background-color: #f9f9f9;
}

.actions {
  display: flex;
  gap: 8px;
}

.edit-btn {
  padding: 6px 12px;
  background-color: #2ecc71;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.edit-btn:hover {
  background-color: #27ae60;
}

.delete-btn {
  padding: 6px 12px;
  background-color: #e74c3c;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.delete-btn:hover {
  background-color: #c0392b;
}
</style>
