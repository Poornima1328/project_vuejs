# Restaurant Management App

A Vue.js 3 CRUD application for managing restaurants with user authentication, built with Vite and JSON Server as the mock backend API.

## Features

- User Sign Up & Login with localStorage-based session
- Dynamic header navigation (auth-aware)
- Logout functionality
- Restaurant listing with search
- Add new restaurant
- Edit/Update restaurant (prefilled form)
- Delete restaurant

## Tech Stack

- **Frontend:** Vue.js 3 (Options API), Vue Router 4, Vite
- **Backend (Mock API):** JSON Server
- **Styling:** Scoped CSS

## Prerequisites

| Requirement | Version | Download |
|-------------|---------|----------|
| Node.js | v18 or higher | [https://nodejs.org](https://nodejs.org) |
| npm | Comes with Node.js | Included |
| Git | Any recent version | [https://git-scm.com](https://git-scm.com) |

**Verify installation (works on Linux, Windows, and macOS):**

```bash
node -v
npm -v
```

## Project Setup

```bash
# 1. create  vue projectname
vue create projectname
cd Restaurant_App_vuejs

# 2. Install dependencies
npm install
```

## Running the Application

You need **two terminals** running simultaneously:

**Terminal 1 — Start the backend API:**

```bash
npm run server
```

**Terminal 2 — Start the frontend:**

```bash
npm run dev -- --host 0.0.0.0 --port 5173
```

Open the URL shown in Terminal 2 (usually http://localhost:5173) in your browser.

## How to Use

1. **Sign Up** — Create an account with name, email, and password
2. **Login** — Log in with your registered email and password
3. **Home** — View the list of all restaurants in a table
4. **Add Restaurant** — Click "Add Restaurant" in the header, fill the form, and submit
5. **Edit** — Click the "Edit" button on any restaurant row, modify the prefilled form, and save
6. **Delete** — Click the "Delete" button on any restaurant row and confirm
7. **Search** — Type in the search bar to filter restaurants
8. **Logout** — Click "Logout" in the header to end your session

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users | List all users |
| POST | /users | Register a new user |
| GET | /users?email=x&password=y | Login (find matching user) |
| GET | /restaurants | List all restaurants |
| POST | /restaurants | Add a new restaurant |
| PUT | /restaurants/:id | Update a restaurant |
| DELETE | /restaurants/:id | Delete a restaurant |

## Testing via curl / PowerShell / Command Prompt

> Replace `localhost:3000` with whatever host your API server is running on.

### Sign Up



**Windows Command Prompt (cmd):**
```cmd
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d "{\"name\":\"Harsha\",\"email\":\"harsha@test.com\",\"password\":\"harsha123\"}"
```



### Login



**Windows Command Prompt (cmd):**
```cmd
curl "http://localhost:3000/users?email=harsha@test.com&password=harsha123"
```



### Add Restaurant



**Windows Command Prompt (cmd):**
```cmd
curl -X POST http://localhost:3000/restaurants -H "Content-Type: application/json" -d "{\"name\":\"Taco Town\",\"address\":\"789 Elm Street\",\"contact\":\"5551234567\",\"description\":\"Authentic Mexican tacos\"}"
```



### List Restaurants

```bash
curl http://localhost:3000/restaurants
```

### Update Restaurant



**Windows Command Prompt (cmd):**
```cmd
curl -X PUT http://localhost:3000/restaurants/1 -H "Content-Type: application/json" -d "{\"name\":\"Pizza Palace Updated\",\"address\":\"123 Main St\",\"contact\":\"1111111111\",\"description\":\"Now even better pizza!\"}"
```



### Delete Restaurant


**Windows PowerShell:**
```powershell
Invoke-RestMethod -Method DELETE -Uri "http://localhost:3000/restaurants/2"
```

## Project Structure

```
vue-restaurant-app/
├── db.json                        # JSON Server database (auto-updated)
├── package.json                   # Dependencies and scripts
├── vite.config.js                 # Vite config with API proxy
├── index.html                     # Entry HTML
└── src/
    ├── main.js                    # App entry point (mounts Vue + Router)
    ├── App.vue                    # Root component (Header + router-view)
    ├── style.css                  # Global styles
    ├── router/
    │   └── index.js               # Vue Router configuration
    └── components/
        ├── Header.vue             # Navigation bar (auth-aware)
        ├── SignUp.vue             # User registration page
        ├── Login.vue              # User login page
        ├── Home.vue               # Restaurant list + search + delete
        ├── AddRestaurant.vue      # Add restaurant form
        └── UpdateRestaurant.vue   # Edit restaurant form (prefilled)
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vue frontend dev server |
| `npm run server` | Start the JSON Server backend API |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |

## Reset Database

To reset all data, replace the contents of `db.json` with:

```json
{
  "users": [],
  "restaurants": []
}
```

Then restart the JSON Server.
